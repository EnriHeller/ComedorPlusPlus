package ar.uba.fi.ingsoft1.product_example.cart;

import ar.uba.fi.ingsoft1.product_example.cartComboItem.*;
import ar.uba.fi.ingsoft1.product_example.cartProductItem.*;
import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
import ar.uba.fi.ingsoft1.product_example.common.exception.NotAvailableStockException;
import ar.uba.fi.ingsoft1.product_example.config.security.JwtService;
import ar.uba.fi.ingsoft1.product_example.config.security.SecurityConfig;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;
import java.util.Optional;

import static org.mockito.ArgumentMatchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(CartRestController.class)
@Import({SecurityConfig.class, JwtService.class})
@WithMockUser
class CartRestControllerTest {

    @Autowired
    MockMvc mvc;

    @Autowired
    ObjectMapper mapper;

    @MockitoBean
    CartService cartService;

    @Test
    void createCart_returns201() throws Exception {
        CartCreateDTO req = new CartCreateDTO(99L);
        CartDTO resp = new CartDTO(1L, 99.0, null, null);

        Mockito.when(cartService.createCart(any())).thenReturn(resp);

        mvc.perform(post("/cart")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(req)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(1L))
                .andExpect(jsonPath("$.totalPrice").value(99.0));
    }

    @Test
    void createCartProductItem_returns201() throws Exception {
        CartProductItemCreateDTO req = new CartProductItemCreateDTO(2, 2L, 5L);
        CartProductItemDTO resp = new CartProductItemDTO(50L, 5L, "CartPI", 10.0, 2, 10.0);

        Mockito.when(cartService.createCartProductItem(any())).thenReturn(resp);

        mvc.perform(post("/cart/cart-product")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(req)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(50L));
    }

    @Test
    void createCartProductItem_throwsNotAvailableStockException_returns409() throws Exception {
        CartProductItemCreateDTO req = new CartProductItemCreateDTO(10, 2, 50);

        Mockito.when(cartService.createCartProductItem(any()))
                .thenThrow(new NotAvailableStockException("This product", 20, 10));

        mvc.perform(post("/cart/cart-product")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(req)))
                .andExpect(status().isConflict());
    }

    @Test
    void createCartComboItem_returns201() throws Exception {
        CartComboItemCreateDTO req = new CartComboItemCreateDTO(1, 3, 2);
        CartComboItemDTO resp = new CartComboItemDTO(77L, 1L, "CartCI", 20.0, 2, 20.0);

        Mockito.when(cartService.createCartComboItem(any())).thenReturn(resp);

        mvc.perform(post("/cart/cart-combo")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(req)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(77L));
    }

    @Test
    void searchCarts_returnsList() throws Exception {
        CartDTO dto = new CartDTO(1L, 99.0, null, null);

        Mockito.when(cartService.searchCarts(eq(99L)))
                .thenReturn(List.of(dto));

        mvc.perform(get("/cart/99"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].id").value(1L));
    }

    @Test
    void searchCartProductItems_ok() throws Exception {
        CartProductItemDTO dto = new CartProductItemDTO(50L, 1L, "CartPI", 10.0, 5, 10.0);

        Mockito.when(cartService.searchCartProductItems(any()))
                .thenReturn(List.of(dto));

        mvc.perform(get("/cart/cart-product")
                        .param("cartId", "1")
                        .param("productId", "2"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].productId").value(1L));
    }

    @Test
    void searchCartComboItems_ok() throws Exception {
        CartComboItemDTO dto = new CartComboItemDTO(30L, 1L, "CartCI", 20.0, 2, 20.0);

        Mockito.when(cartService.searchCartComboItems(any()))
                .thenReturn(List.of(dto));

        mvc.perform(get("/cart/cart-combo")
                        .param("cartId", "1")
                        .param("comboId", "3"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].comboId").value(1L));
    }

    @Test
    void updateCartProductItem_ok() throws Exception {
        CartProductItemUpdateDTO req = new CartProductItemUpdateDTO(50L, 10L, Optional.of(20));
        CartProductItemDTO resp = new CartProductItemDTO(50L, 1L, "CartPI", 10.0, 10, 10.0);

        Mockito.when(cartService.updateCartProductItem(any())).thenReturn(resp);

        mvc.perform(patch("/cart/cart-product")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(req)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.quantity").value(10));
    }

    @Test
    void updateCartProductItem_notFound_returns404() throws Exception {
        CartProductItemUpdateDTO req = new CartProductItemUpdateDTO(999L, 5L, Optional.of(20));

        Mockito.when(cartService.updateCartProductItem(any()))
                .thenThrow(new ItemNotFoundException("this", 1L));

        mvc.perform(patch("/cart/cart-product")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(req)))
                .andExpect(status().isNotFound());
    }

    @Test
    void updateCartComboItem_ok() throws Exception {
        CartComboItemUpdateDTO req = new CartComboItemUpdateDTO(10L, 4L, Optional.of(20));
        CartComboItemDTO resp = new CartComboItemDTO(10L, 1L, "CartCI", 10.0, 4, 10.0);

        Mockito.when(cartService.updateCartComboItem(any())).thenReturn(resp);

        mvc.perform(patch("/cart/cart-combo")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(req)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.quantity").value(4));
    }

    @Test
    void updateCartComboItem_notFound_returns404() throws Exception {
        CartComboItemUpdateDTO req = new CartComboItemUpdateDTO(50L, 3L, Optional.of(20));

        Mockito.when(cartService.updateCartComboItem(any()))
                .thenThrow(new ItemNotFoundException("this", 1L));

        mvc.perform(patch("/cart/cart-combo")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(req)))
                .andExpect(status().isNotFound());
    }

    @Test
    void deleteCartProductItem_ok() throws Exception {
        CartProductItemDeleteDTO req = new CartProductItemDeleteDTO(10L, 1L);

        mvc.perform(delete("/cart/cart-product")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(req)))
                .andExpect(status().isOk());
    }

    @Test
    void deleteCartProductItem_notFound_returns404() throws Exception {
        CartProductItemDeleteDTO req = new CartProductItemDeleteDTO(10L, 1L);

        Mockito.doThrow(new ItemNotFoundException("this", 1L))
                .when(cartService).deleteCartProductItem(any());

        mvc.perform(delete("/cart/cart-product")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(req)))
                .andExpect(status().isNotFound());
    }

    @Test
    void deleteCartComboItem_ok() throws Exception {
        CartComboItemDeleteDTO req = new CartComboItemDeleteDTO(10L, 1L);

        mvc.perform(delete("/cart/cart-combo")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(req)))
                .andExpect(status().isOk());
    }

    @Test
    void deleteCartComboItem_notFound_returns404() throws Exception {
        CartComboItemDeleteDTO req = new CartComboItemDeleteDTO(10L, 1L);

        Mockito.doThrow(new ItemNotFoundException("this", 1L))
                .when(cartService).deleteCartComboItem(any());

        mvc.perform(delete("/cart/cart-combo")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(req)))
                .andExpect(status().isNotFound());
    }


    @Test
    void deleteCart_ok() throws Exception {
        mvc.perform(delete("/cart/77"))
                .andExpect(status().isOk());
    }

    @Test
    void deleteCart_notFound_returns404() throws Exception {
        Mockito.doThrow(new ItemNotFoundException("this", 1L))
                .when(cartService).deleteCart(eq(77L));

        mvc.perform(delete("/cart/77"))
                .andExpect(status().isNotFound());
    }

    @Test
    void clearCart_ok() throws Exception {
        mvc.perform(delete("/cart/5/items"))
                .andExpect(status().isOk());
    }

    @Test
    void clearCart_notFound_returns404() throws Exception {
        Mockito.doThrow(new ItemNotFoundException("this", 1L))
                .when(cartService).clearCart(eq(5L));

        mvc.perform(delete("/cart/5/items"))
                .andExpect(status().isNotFound());
    }
}
