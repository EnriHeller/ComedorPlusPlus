package ar.uba.fi.ingsoft1.product_example.ingredients;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.user;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.util.HashMap;
import java.util.Optional;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import com.fasterxml.jackson.databind.ObjectMapper;

@SpringBootTest
@AutoConfigureMockMvc
class IngredientIntegrationTest {

    @Autowired
    private IngredientService ingredientService;

    @Autowired
    private IngredientRepository ingredientRepository;

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private JavaMailSender javaMailSender;

    @BeforeEach
    void setup() {
        ingredientRepository.deleteAll();
    }

    @Test
    @WithMockUser(username = "user")
    void getAllReturnsCreatedIngredient() throws Exception {
        var name = "Tomate";
        var quantity = 5;

        ingredientService.createIngredient(new IngredientCreateDTO(name, quantity));

        mockMvc.perform(get("/ingredients").contentType(MediaType.APPLICATION_JSON))
                .andExpectAll(
                        status().isOk(),
                        jsonPath("$[0].id").isNumber(),
                        jsonPath("$[0].name").value(name),
                        jsonPath("$[0].quantity").value(quantity)
                );
    }

    @Test
    @WithMockUser(username = "user")
    void getReturnsLatestUpdate() throws Exception {
        var name1 = "Lechuga";
        var name2 = "Lechuga fresca";
        var qty1 = 3;
        var qty2 = 5;

        var id = ingredientService.createIngredient(
                new IngredientCreateDTO(name1, qty1)
        ).id();

        ingredientService.updateIngredient(
                id,
                new IngredientUpdateDTO(Optional.of(name2), Optional.of(qty2))
        );

        var response = ingredientService.getIngredientById(id);

        assertEquals(name2, response.orElseThrow().name());
        assertEquals(qty2, response.orElseThrow().quantity());
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void createIngredientStoresProperly() throws Exception {
        var body = new HashMap<String, Object>();
        body.put("name", "Tomate");
        body.put("quantity", 10);

        String json = new ObjectMapper().writeValueAsString(body);

        mockMvc.perform(post("/ingredients")
                        .with(csrf())
                        .with(user("admin").roles("ADMIN"))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").exists())
                .andExpect(jsonPath("$.name").value("Tomate"))
                .andExpect(jsonPath("$.quantity").value(10));

        assertEquals(1, ingredientRepository.count());
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void createInvalidIngredientReturnsBadRequest() throws Exception {
        var invalidJson = """
            {
              "name": "",
              "quantity": -5
            }
            """;

        mockMvc.perform(post("/ingredients")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(invalidJson))
                .andExpect(status().isBadRequest());
    }

    @Test
    @WithMockUser
    void getAllReturnsAllIngredients() throws Exception {
        ingredientService.createIngredient(new IngredientCreateDTO("Tomate", 10));
        ingredientService.createIngredient(new IngredientCreateDTO("Lechuga", 5));

        mockMvc.perform(get("/ingredients").contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(2))
                .andExpect(jsonPath("$[0].name").exists());
    }

    @Test
    @WithMockUser
    void getIngredientsByNameFiltersResults() throws Exception {
        ingredientService.createIngredient(new IngredientCreateDTO("Tomate", 10));
        ingredientService.createIngredient(new IngredientCreateDTO("Lechuga", 5));
        ingredientService.createIngredient(new IngredientCreateDTO("Tomillo", 7));

        mockMvc.perform(get("/ingredients?name=Tom"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(2))
                .andExpect(jsonPath("$[0].name").value(org.hamcrest.Matchers.containsString("Tom")));
    }

    @Test
    @WithMockUser
    void getIngredientByIdWorks() throws Exception {
        var dto = ingredientService.createIngredient(new IngredientCreateDTO("Zanahoria", 3));

        mockMvc.perform(get("/ingredients/" + dto.id()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(dto.id()))
                .andExpect(jsonPath("$.name").value("Zanahoria"))
                .andExpect(jsonPath("$.quantity").value(3));
    }

    @Test
    @WithMockUser
    void getNonexistentIngredientReturns404() throws Exception {
        mockMvc.perform(get("/ingredients/9999"))
                .andExpect(status().isNotFound());
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void updateIngredientUpdatesOnlyGivenFields() throws Exception {
        var created = ingredientService.createIngredient(new IngredientCreateDTO("Papa", 4));

        var updateBody = new HashMap<String, Object>();
        updateBody.put("name", "Papa blanca");
        String json = new ObjectMapper().writeValueAsString(updateBody);

        mockMvc.perform(patch("/ingredients/" + created.id())
                        .with(csrf())
                        .with(user("admin").roles("ADMIN"))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Papa blanca"))
                .andExpect(jsonPath("$.quantity").value(4)); // no cambió la cantidad

        var updated = ingredientRepository.findById(created.id()).orElseThrow();
        assertEquals("Papa blanca", updated.getName());
        assertEquals(4, updated.getQuantity());
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void deleteIngredientRemovesItFromDatabase() throws Exception {
        var dto = ingredientService.createIngredient(new IngredientCreateDTO("Ajo", 2));

        mockMvc.perform(delete("/ingredients/" + dto.id())
                        .with(csrf())
                        .with(user("admin").roles("ADMIN")))
                .andExpect(status().isOk());

        assertFalse(ingredientRepository.findById(dto.id()).isPresent());
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void deleteNonExistentIngredientReturnsNotFound() throws Exception {
        mockMvc.perform(delete("/ingredients/9999")
                        .with(csrf())
                        .with(user("admin").roles("ADMIN")))
                .andExpect(status().isNotFound());
    }

    @Test
    void ingredientUpdateDtoApplyToWorksCorrectly() {
        var ingredient = new Ingredient("Tomate", 10);
        var update = new IngredientUpdateDTO(Optional.of("Tomate Cherry"), Optional.of(15));

        var updated = update.applyTo(ingredient);
        assertEquals("Tomate Cherry", updated.getName());
        assertEquals(15, updated.getQuantity());
    }

    @Test
    void multipleSequentialUpdatesPersistCorrectly() throws Exception {
        var dto = ingredientService.createIngredient(new IngredientCreateDTO("Cebolla", 10));

        ingredientService.updateIngredient(dto.id(), new IngredientUpdateDTO(Optional.of("Cebolla blanca"), Optional.empty()));
        ingredientService.updateIngredient(dto.id(), new IngredientUpdateDTO(Optional.empty(), Optional.of(20)));

        var finalDto = ingredientService.getIngredientById(dto.id()).orElseThrow();
        assertEquals("Cebolla blanca", finalDto.name());
        assertEquals(20, finalDto.quantity());
    }


}
