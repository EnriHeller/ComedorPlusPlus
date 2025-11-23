package ar.uba.fi.ingsoft1.product_example.items;

import ar.uba.fi.ingsoft1.product_example.config.security.JwtService;
import ar.uba.fi.ingsoft1.product_example.config.security.SecurityConfig;
import ar.uba.fi.ingsoft1.product_example.promotions.model.ItemType;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(ItemRestController.class)
@Import({ SecurityConfig.class, JwtService.class })
class ItemRestControllerTest {

    @Autowired
    MockMvc mockMvc;

    @MockitoBean
    ItemService itemService;

    @Test
    @WithMockUser(roles = { "ADMIN" })
    void search_noParams_callsServiceWithEmptyFilter() throws Exception {
        when(itemService.getItems(any())).thenReturn(List.of());

        mockMvc.perform(get("/items"))
                .andExpect(status().isOk());

        verify(itemService).getItems(new ItemSearchDTO(
                null, null, null, null, null, List.of()
        ));
    }

    @Test
    @WithMockUser(roles = { "ADMIN" })
    void search_withAllParams_callsServiceWithCorrectDTO() throws Exception {
        when(itemService.getItems(any())).thenReturn(List.of());

        mockMvc.perform(get("/items")
                .param("name", "Mouse")
                .param("minPrice", "100")
                .param("maxPrice", "500")
                .param("sort", "price")
                .param("type", "PRODUCT")
                .param("categories", "1,2,3")
        ).andExpect(status().isOk());

        verify(itemService).getItems(new ItemSearchDTO(
                "Mouse",
                100.0,
                500.0,
                "price",
                ItemType.PRODUCT,
                List.of(1L, 2L, 3L)
        ));
    }

    @Test
    @WithMockUser(roles = { "ADMIN" })
    void search_categoriesEmpty_returnsEmptyList() throws Exception {
        when(itemService.getItems(any())).thenReturn(List.of());

        mockMvc.perform(get("/items")
                .param("categories", "")
        ).andExpect(status().isOk());

        verify(itemService).getItems(new ItemSearchDTO(
                null, null, null, null, null, List.of()
        ));
    }

    @Test
    @WithMockUser(roles = { "ADMIN" })
    void search_categoriesWithSpaces_filtersBlanks() throws Exception {
        when(itemService.getItems(any())).thenReturn(List.of());

        mockMvc.perform(get("/items")
                .param("categories", " 1 , , 2 ,   3 ")
        ).andExpect(status().isOk());

        verify(itemService).getItems(new ItemSearchDTO(
                null, null, null, null, null, List.of(1L, 2L, 3L)
        ));
    }
}
