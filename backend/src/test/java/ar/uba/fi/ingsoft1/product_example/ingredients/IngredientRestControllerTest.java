package ar.uba.fi.ingsoft1.product_example.ingredients;

import ar.uba.fi.ingsoft1.product_example.config.security.JwtService;
import ar.uba.fi.ingsoft1.product_example.config.security.SecurityConfig;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;
import java.util.Optional;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(controllers = IngredientRestController.class)
@Import({SecurityConfig.class, JwtService.class})
class IngredientRestControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private IngredientService ingredientService;

    @Test
    @WithMockUser
    void getIngredientByIdReturnsOk() throws Exception {
        var dto = new IngredientDTO(1L, "Queso", 5);
        when(ingredientService.getIngredientById(1L)).thenReturn(Optional.of(dto));

        mockMvc.perform(get("/ingredients/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(1))
                .andExpect(jsonPath("$.name").value("Queso"))
                .andExpect(jsonPath("$.quantity").value(5));
    }

    @Test
    @WithMockUser
    void getIngredientByIdReturnsNotFound() throws Exception {
        when(ingredientService.getIngredientById(99L)).thenReturn(Optional.empty());

        mockMvc.perform(get("/ingredients/99"))
                .andExpect(status().isNotFound());
    }

    @Test
    @WithMockUser(roles = {"ADMIN"})
    void createIngredientSuccessfully() throws Exception {
        var dto = new IngredientDTO(1L, "Tomate", 10);
        when(ingredientService.createIngredient(any(IngredientCreateDTO.class))).thenReturn(dto);

        mockMvc.perform(post("/ingredients")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                            {
                              "name": "Tomate",
                              "quantity": 10
                            }
                        """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(1))
                .andExpect(jsonPath("$.name").value("Tomate"))
                .andExpect(jsonPath("$.quantity").value(10));
    }

    @Test
    @WithMockUser(roles = {"ADMIN"})
    void createIngredientWithMalformedJsonReturnsBadRequest() throws Exception {
        mockMvc.perform(post("/ingredients")
                        .content("{")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isBadRequest());
    }

    @Test
    @WithMockUser(roles = {"ADMIN"})
    void updateIngredientReturnsUpdatedDTO() throws Exception {
        var dto = new IngredientDTO(1L, "Lechuga", 4);
        when(ingredientService.updateIngredient(any(), any())).thenReturn(Optional.of(dto));

        mockMvc.perform(patch("/ingredients/1")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                            {
                              "name": "Lechuga",
                              "quantity": 4
                            }
                        """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Lechuga"))
                .andExpect(jsonPath("$.quantity").value(4));
    }

    @Test
    @WithMockUser(roles = {"ADMIN"})
    void deleteIngredientReturnsNoContent() throws Exception {
        mockMvc.perform(delete("/ingredients/1"))
                .andExpect(status().isOk());
    }

    @Test
    @WithMockUser(roles = {"ADMIN"})
    void createIngredientWithEmptyNameReturnsBadRequest() throws Exception {
        mockMvc.perform(post("/ingredients")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                        {
                          "name": "",
                          "quantity": 5
                        }
                    """))
                .andExpect(status().isBadRequest());
    }

    @Test
    @WithMockUser(roles = {"ADMIN"})
    void createIngredientWithNegativeQuantityReturnsBadRequest() throws Exception {
        mockMvc.perform(post("/ingredients")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                        {
                          "name": "Sal",
                          "quantity": -3
                        }
                    """))
                .andExpect(status().isBadRequest());
    }

    @Test
    @WithMockUser
    void getIngredientsByNameReturnsMatchingResults() throws Exception {
        var dto = new IngredientDTO(1L, "Tomate", 10);
        when(ingredientService.getIngredientsByName(any())).thenReturn(List.of(dto));

        mockMvc.perform(get("/ingredients?name=Tom"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].name").value("Tomate"));
    }

    @Test
    @WithMockUser
    void getIngredientsByNameReturnsEmptyListIfNoMatches() throws Exception {
        when(ingredientService.getIngredientsByName(any())).thenReturn(List.of());

        mockMvc.perform(get("/ingredients?name=XYZ"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$").isEmpty());
    }

}
