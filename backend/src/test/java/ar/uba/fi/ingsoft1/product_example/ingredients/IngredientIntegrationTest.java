package ar.uba.fi.ingsoft1.product_example.ingredients;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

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

@SpringBootTest
@AutoConfigureMockMvc
class IngredientIntegrationTest {

    @Autowired
    private IngredientService ingredientService;

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private JavaMailSender javaMailSender;

    @BeforeEach
    void setup() {
        // Podria limpiarse la db si fuera necesario
    }

    @Test
    @WithMockUser(username = "user")
    void getAllReturnsCreatedIngredient() throws Exception {
        var name = "Tomate";
        var quantity = 5;
        ingredientService.createIngredient(new IngredientCreateDTO(name, quantity));

        mockMvc.perform(get("/ingredients").contentType(MediaType.APPLICATION_JSON)).andExpectAll(status().isOk(),
                jsonPath("$[0].id").isNumber(), jsonPath("$[0].name").value("Tomate"),
                jsonPath("$[0].quantity").value(5));
    }

    @Test
    void getReturnsLatestUpdate() throws Exception {
        var name1 = "Lechuga";
        var name2 = "Lechuga fresca";
        var qty = 3;

        var id = ingredientService.createIngredient(new IngredientCreateDTO(name1, qty)).id();
        ingredientService.updateIngredient(id, new IngredientUpdateDTO(Optional.of(name2), Optional.of(5)));

        var response = ingredientService.getIngredientById(id);

        assertEquals(name2, response.orElseThrow().name());
        assertEquals(5, response.orElseThrow().quantity());
    }
}
