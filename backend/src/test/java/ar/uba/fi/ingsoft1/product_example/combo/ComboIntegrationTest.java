package ar.uba.fi.ingsoft1.product_example.combo;

import com.fasterxml.jackson.databind.ObjectMapper;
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

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.user;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultHandlers.print;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class ComboIntegrationTest {

    @Autowired
    private ComboService comboService;

    @Autowired
    private ComboRepository comboRepository;

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private JavaMailSender javaMailSender;

    @BeforeEach
    void setup() {
        comboRepository.deleteAll();
    }

    @Test
    @WithMockUser(username = "user")
    void getAllReturnsCreatedCombo() throws Exception {
        var name = "Combo Test";
        var description = "Un combo delicioso";
        var price = 250.0;

        comboService.createCombo(new ComboCreateDTO(name, description, price, null, null));

        mockMvc.perform(get("/combos").contentType(MediaType.APPLICATION_JSON))
                .andExpectAll(
                        status().isOk(),
                        jsonPath("$[0].id").isNumber(),
                        jsonPath("$[0].name").value(name),
                        jsonPath("$[0].price").value(price)
                );
    }

    @Test
    void updateComboPersistsChanges() {
        var name1 = "Combo Estudiante";
        var name2 = "Combo Universitario";
        var price1 = 200.0;
        var price2 = 300.0;

        var id = comboService.createCombo(
                new ComboCreateDTO(name1, "Económico", price1, null, null)
        ).id();

        comboService.updateCombo(
                id,
                new ComboUpdateDTO(Optional.of(name2), Optional.empty(), Optional.of(price2), Optional.empty(), Optional.empty())
        );

        var response = comboService.getComboById(id);

        assertTrue(response.isPresent());
        assertEquals(name2, response.get().name());
        assertEquals(price2, response.get().price());
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void createInvalidComboReturnsBadRequest() throws Exception {
        var invalidJson = """
            {
              "name": "",
              "description": "Combo inválido",
              "price": -50
            }
            """;

        mockMvc.perform(post("/combos")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(invalidJson))
                .andExpect(status().isBadRequest());
    }

    @Test
    @WithMockUser
    void getComboByIdWorks() throws Exception {
        var dto = comboService.createCombo(
                new ComboCreateDTO("Combo Simple", "Desc", 100.0, null, null)
        );

        mockMvc.perform(get("/combos/" + dto.id())
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(dto.id()))
                .andExpect(jsonPath("$.name").value("Combo Simple"))
                .andExpect(jsonPath("$.price").value(100.0));
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void deleteComboRemovesItFromDatabase() throws Exception {
        var dto = comboService.createCombo(
                new ComboCreateDTO("Combo a borrar", "Desc", 150.0, null, null)
        );

        mockMvc.perform(delete("/combos/" + dto.id()))
                .andExpect(status().isOk());

        assertFalse(comboRepository.findById(dto.id()).isPresent());
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void deleteNonExistentComboReturnsNotFound() throws Exception {
        mockMvc.perform(delete("/combos/9999"))
                .andExpect(status().isNotFound());
    }

    @Test
    @WithMockUser
    void getCombosByNameFiltersResults() throws Exception {
        comboService.createCombo(new ComboCreateDTO("Combo Test A", "desc", 100.0, null, null));
        comboService.createCombo(new ComboCreateDTO("Combo Test B", "desc", 200.0, null, null));
        comboService.createCombo(new ComboCreateDTO("Otro Combo", "desc", 300.0, null, null));

        mockMvc.perform(get("/combos?name=Test"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(2))
                .andExpect(jsonPath("$[0].name").value(org.hamcrest.Matchers.containsString("Test")));
    }

    @Test
    void partialUpdateOnlyChangesGivenFields() {
        var combo = comboService.createCombo(new ComboCreateDTO("Combo Original", "Desc", 100.0, null, null));
        comboService.updateCombo(combo.id(),
                new ComboUpdateDTO(Optional.empty(), Optional.of("Nuevo Desc"), Optional.empty(), Optional.empty(), Optional.empty()));

        var updated = comboService.getComboById(combo.id());
        assertEquals("Nuevo Desc", updated.orElseThrow().description());
        assertEquals(100.0, updated.orElseThrow().price()); // el precio no cambió
    }

    @Test
    @WithMockUser
    void getComboByInvalidIdReturns404() throws Exception {
        mockMvc.perform(get("/combos/9999"))
                .andExpect(status().isNotFound());
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void createComboWithPhotoAndUrlStoresProperly() throws Exception {
        var name = "Combo con Foto";
        var description = "Delicioso combo con imagen";
        var price = 500.0;
        var photo = "base64encodeddata==";
        var photoUrl = "https://example.com/image.jpg";

        var body = new java.util.HashMap<String, Object>();
        body.put("name", name);
        body.put("description", description);
        body.put("price", price);
        body.put("photo", photo);
        body.put("photoUrl", photoUrl);

        String json = new ObjectMapper().writeValueAsString(body);

        mockMvc.perform(post("/combos")
                        .with(csrf())
                        .with(user("admin").roles("ADMIN"))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json))
                .andDo(print())
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.name").value(name))
                .andExpect(jsonPath("$.photo").value(photo))
                .andExpect(jsonPath("$.photoUrl").value(photoUrl));
    }

//    @Test
//    @WithMockUser(roles = "ADMIN")
//    void updateNonExistentComboReturnsNotFound() throws Exception {
//        var updateBody = new java.util.HashMap<String, Object>();
//        updateBody.put("name", "Combo Fantasma");
//        updateBody.put("price", 999.99);
//
//        String json = new ObjectMapper().writeValueAsString(updateBody);
//
//        mockMvc.perform(patch("/combos/9999")
//                        .with(csrf())
//                        .contentType(MediaType.APPLICATION_JSON)
//                        .content(json))
//                .andDo(print())
//                .andExpect(status().isNotFound());
//    }



}
