package ar.uba.fi.ingsoft1.product_example.ProductIngredient;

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

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(controllers = ProductIngredientRestController.class)
@Import({SecurityConfig.class, JwtService.class})
class ProductIngredientRestControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private ProductIngredientService productIngredientService;

    @Test
    @WithMockUser
    void getByProductIdReturnsList() throws Exception {
        var dto = new ProductIngredientDTO(1L, 2L, 0.5);
        when(productIngredientService.getByProductId(1L)).thenReturn(List.of(dto));

        mockMvc.perform(get("/products-ingredients/by-product/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].productId").value(1))
                .andExpect(jsonPath("$[0].ingredientId").value(2))
                .andExpect(jsonPath("$[0].quantity").value(0.5));
    }

    @Test
    @WithMockUser
    void createReturnsCreated() throws Exception {
        var dto = new ProductIngredientDTO(1L, 2L, 0.5);
        when(productIngredientService.create(new ProductIngredientCreateDTO(0.5, 1L, 2L)))
                .thenReturn(dto);

        mockMvc.perform(post("/products-ingredients")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"quantity\":0.5,\"productId\":1,\"ingredientId\":2}"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.productId").value(1))
                .andExpect(jsonPath("$.ingredientId").value(2))
                .andExpect(jsonPath("$.quantity").value(0.5));
    }
}
