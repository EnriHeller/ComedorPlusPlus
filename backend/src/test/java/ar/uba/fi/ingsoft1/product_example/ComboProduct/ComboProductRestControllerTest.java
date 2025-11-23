package ar.uba.fi.ingsoft1.product_example.ComboProduct;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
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

@WebMvcTest(controllers = ComboProductRestController.class)
@Import({SecurityConfig.class, JwtService.class})
class ComboProductRestControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private ComboProductService comboProductService;

    // -------------------------------------------------------------
    // GET /by-combo-name
    // -------------------------------------------------------------
    @Test
    @WithMockUser
    void getCombosByNameReturnsList() throws Exception {
        when(comboProductService.getComboProductsByComboName(any()))
                .thenReturn(List.of(new ComboProductDTO(1L, 2L, "Combo", 3)));

        mockMvc.perform(get("/combos-products/by-combo-name?comboName=Super"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].comboId").value(1));
    }

    // -------------------------------------------------------------
    // GET /by-combo/{comboId}
    // -------------------------------------------------------------
    @Test
    @WithMockUser
    void getComboProductsByComboIdReturnsList() throws Exception {
        when(comboProductService.getComboProductsByComboId(5L))
                .thenReturn(List.of(new ComboProductDTO(5L, 10L, "Combo", 2)));

        mockMvc.perform(get("/combos-products/by-combo/5"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].comboId").value(5));
    }

    // -------------------------------------------------------------
    // GET /{comboId}/{productId}
    // -------------------------------------------------------------
    @Test
    @WithMockUser
    void getComboProductByIdsReturnsOk() throws Exception {
        when(comboProductService.getComboProductByIds(1L, 2L))
                .thenReturn(new ComboProductDTO(1L, 2L, "Combo", 4));

        mockMvc.perform(get("/combos-products/1/2"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.productId").value(2));
    }

    @Test
    @WithMockUser
    void getComboProductByIdsReturnsNotFound() throws Exception {
        when(comboProductService.getComboProductByIds(1L, 99L))
                .thenThrow(new ItemNotFoundException("ComboProduct", new ComboProductPK(1L, 99L)));

        mockMvc.perform(get("/combos-products/1/99"))
                .andExpect(status().isNotFound());
    }

    // -------------------------------------------------------------
    // PATCH /{comboId}/{productId}
    // -------------------------------------------------------------
    @Test
    @WithMockUser(roles = {"ADMIN"})
    void updateComboProductReturnsOk() throws Exception {
        when(comboProductService.updateComboProduct(eq(1L), eq(2L), any()))
                .thenReturn(new ComboProductDTO(1L, 2L, "Combo", 10));

        mockMvc.perform(patch("/combos-products/1/2")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                            {"quantity": 10}
                        """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.quantity").value(10));
    }

    @Test
    @WithMockUser(roles = {"ADMIN"})
    void updateComboProductReturnsNotFound() throws Exception {
        when(comboProductService.updateComboProduct(eq(1L), eq(2L), any()))
                .thenThrow(new ItemNotFoundException("ComboProduct", new ComboProductPK(1L, 2L)));

        mockMvc.perform(patch("/combos-products/1/2")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                            {"quantity": 5}
                        """))
                .andExpect(status().isNotFound());
    }

    // -------------------------------------------------------------
    // POST /
    // -------------------------------------------------------------
    @Test
    @WithMockUser(roles = {"ADMIN"})
    void createComboProductReturnsCreated() throws Exception {
        when(comboProductService.createComboProduct(any()))
                .thenReturn(new ComboProductDTO(1L, 2L, "Combo", 3));

        mockMvc.perform(post("/combos-products")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                            {
                                "comboId": 1,
                                "productId": 2,
                                "quantity": 3
                            }
                        """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.productId").value(2));
    }

    @Test
    @WithMockUser(roles = {"ADMIN"})
    void createComboProductReturnsBadRequestOnInvalidJson() throws Exception {
        mockMvc.perform(post("/combos-products")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{"))
                .andExpect(status().isBadRequest());
    }

    // -------------------------------------------------------------
    // DELETE /{comboId}/{productId}
    // -------------------------------------------------------------
    @Test
    @WithMockUser(roles = {"ADMIN"})
    void deleteComboProductReturnsNoContent() throws Exception {
        mockMvc.perform(delete("/combos-products/1/2"))
                .andExpect(status().isNoContent());
    }

    @Test
    @WithMockUser(roles = {"ADMIN"})
    void deleteComboProductReturnsNotFound() throws Exception {
        doThrow(new ItemNotFoundException("ComboProduct", new ComboProductPK(1L, 99L)))
                .when(comboProductService).deleteComboProduct(1L, 99L);

        mockMvc.perform(delete("/combos-products/1/99"))
                .andExpect(status().isNotFound());
    }

    // -------------------------------------------------------------
    // POST /batch
    // -------------------------------------------------------------
    @Test
    @WithMockUser(roles = {"ADMIN"})
    void createBatchReturnsCreated() throws Exception {
        when(comboProductService.createBatch(any()))
                .thenReturn(List.of(
                        new ComboProductDTO(1L, 2L, "Combo1", 3),
                        new ComboProductDTO(1L, 3L, "Combo2", 5)
                ));

        mockMvc.perform(post("/combos-products/batch")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                            {
                              "comboId": 1,
                              "products": [
                                {"productId": 2, "quantity": 3},
                                {"productId": 3, "quantity": 5}
                              ]
                            }
                        """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$[0].productId").value(2))
                .andExpect(jsonPath("$[1].productId").value(3));
    }

    @Test
    @WithMockUser(roles = {"ADMIN"})
    void createBatchReturnsBadRequestOnInvalidJson() throws Exception {
        mockMvc.perform(post("/combos-products/batch")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{"))
                .andExpect(status().isBadRequest());
    }

}
