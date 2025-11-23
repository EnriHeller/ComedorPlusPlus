package ar.uba.fi.ingsoft1.product_example.ingredients;

import ar.uba.fi.ingsoft1.product_example.config.security.JwtService;
import ar.uba.fi.ingsoft1.product_example.config.security.SecurityConfig;
import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;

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
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(controllers = IngredientRestController.class)
@Import({SecurityConfig.class, JwtService.class})
class IngredientRestControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private IngredientService ingredientService;

    // ----------------------------------------------------------------------
    // GET /ingredients
    // ----------------------------------------------------------------------
    @Test
    @WithMockUser
    void getIngredientsReturnsList() throws Exception {

        var dto = new IngredientDTO(1L, "Azucar", 20);

        when(ingredientService.getIngredientsByName(any(IngredientSearchDTO.class)))
            .thenReturn(List.of(dto));

        mockMvc.perform(get("/ingredients"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].id").value(1))
                .andExpect(jsonPath("$[0].name").value("Azucar"));
    }

    // ----------------------------------------------------------------------
    // GET /ingredients/{id} - FOUND
    // ----------------------------------------------------------------------
    @Test
    @WithMockUser
    void getIngredientByIdReturnsOk() throws Exception {

        var dto = new IngredientDTO(5L, "Harina", 10);

        when(ingredientService.getIngredientById(5L)).thenReturn(Optional.of(dto));

        mockMvc.perform(get("/ingredients/5"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(5))
                .andExpect(jsonPath("$.name").value("Harina"))
                .andExpect(jsonPath("$.quantity").value(10));
    }

    // ----------------------------------------------------------------------
    // GET /ingredients/{id} - NOT FOUND
    // ----------------------------------------------------------------------
    @Test
    @WithMockUser
    void getIngredientByIdReturns404() throws Exception {

        when(ingredientService.getIngredientById(8L)).thenReturn(Optional.empty());

        mockMvc.perform(get("/ingredients/8"))
                .andExpect(status().isNotFound());
    }

    // ----------------------------------------------------------------------
    // POST /ingredients
    // ----------------------------------------------------------------------

    @Test
    @WithMockUser(roles = { "ADMIN" })
    void createIngredientReturnsCreated() throws Exception {

        var dto = new IngredientDTO(3L, "Sal", 10);

        when(ingredientService.createIngredient(
                new IngredientCreateDTO("Sal", 10)
        )).thenReturn(dto);

        mockMvc.perform(post("/ingredients")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {"name":"Sal","quantity": 10}
                """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(3))
                .andExpect(jsonPath("$.name").value("Sal"));
    }


    @Test
    @WithMockUser(roles = { "CLIENT" })
    void createIngredientbyCreateReturnsForbidden() throws Exception {

        var dto = new IngredientDTO(3L, "Sal", 10);

        when(ingredientService.createIngredient(
                new IngredientCreateDTO("Sal", 10)
        )).thenReturn(dto);

        mockMvc.perform(post("/ingredients")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {"name":"Sal","quantity": 10}
                """))
                .andExpect(status().isForbidden());
    }


    // ----------------------------------------------------------------------
    // PATCH /ingredients/{id}
    // ----------------------------------------------------------------------
    @Test
    @WithMockUser(roles = { "ADMIN" })
    void updateIngredientReturnsOk() throws Exception {

        var dto = new IngredientDTO(10L, "Aceite", 10);

        when(ingredientService.updateIngredient(
                eq(10L),
                eq(new IngredientUpdateDTO(Optional.of("Aceite"),Optional.of(10)))
        )).thenReturn(Optional.of(dto));

        mockMvc.perform(patch("/ingredients/10")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {"name":"Aceite","quantity": 10}
                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Aceite"))
                .andExpect(jsonPath("$.quantity").value(10));
    }

    // ----------------------------------------------------------------------
    // PATCH /ingredients/{id} - NOT FOUND
    // ----------------------------------------------------------------------
    @Test
    @WithMockUser(roles = { "ADMIN" })
    void updateIngredientReturns404() throws Exception {

        when(ingredientService.updateIngredient(
                eq(22L),
                any(IngredientUpdateDTO.class)
        )).thenReturn(Optional.empty());

        mockMvc.perform(patch("/ingredients/22")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {"name":"X","description":"Y"}
                """))
                .andExpect(status().isNotFound());
    }

    // ----------------------------------------------------------------------
    // DELETE /ingredients/{id}
    // ----------------------------------------------------------------------
    @Test
    @WithMockUser
    void deleteIngredientReturnsOk() throws Exception {

        doNothing().when(ingredientService).deleteIngredient(7L);

        mockMvc.perform(delete("/ingredients/7"))
                .andExpect(status().isOk());
    }
}
