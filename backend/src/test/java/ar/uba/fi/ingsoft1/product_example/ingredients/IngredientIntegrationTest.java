package ar.uba.fi.ingsoft1.product_example.ingredients;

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

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;

@SpringBootTest(
        properties = {
                "spring.datasource.url=jdbc:h2:mem:testdb",
                "spring.jpa.hibernate.ddl-auto=create-drop"
        }
)
@AutoConfigureMockMvc
class IngredientIntegrationTest {

    @Autowired
    private IngredientService ingredientService;

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean  // ← AGREGAR ESTO
    private JavaMailSender javaMailSender;

    @BeforeEach
    void setUp() {
        // Limpia la base de datos antes de cada test si es necesario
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
                        jsonPath("$[0].name").value("Tomate"),
                        jsonPath("$[0].quantity").value(5)
                );
    }

    @Test
    @WithMockUser(username = "user")  // ← AGREGAR ESTO también
    void getReturnsLatestUpdate() {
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