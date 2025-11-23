package ar.uba.fi.ingsoft1.product_example.promotions;

import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
import ar.uba.fi.ingsoft1.product_example.config.security.JwtService;
import ar.uba.fi.ingsoft1.product_example.config.security.SecurityConfig;

import com.fasterxml.jackson.databind.ObjectMapper;

import ar.uba.fi.ingsoft1.product_example.promotions.PromotionRestController;
import ar.uba.fi.ingsoft1.product_example.promotions.PromotionService;
import ar.uba.fi.ingsoft1.product_example.promotions.PromotionCreateDTO;
import ar.uba.fi.ingsoft1.product_example.promotions.PromotionDTO;
import ar.uba.fi.ingsoft1.product_example.promotions.model.PromotionType;
import ar.uba.fi.ingsoft1.product_example.promotions.PromotionUpdateDTO;
import ar.uba.fi.ingsoft1.product_example.promotions.expirations.ExpirationType;

import org.junit.jupiter.api.Test;
import org.mockito.Mockito;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;

import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;
import java.util.Optional;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(PromotionRestController.class)
@Import({SecurityConfig.class, JwtService.class})
class PromotionRestControllerTest {

    @Autowired
    private MockMvc mvc;

    @Autowired
    private ObjectMapper mapper;

    @MockitoBean
    private PromotionService promoService;

    // ------------------------------------------------------------
    // GET /promotions
    // ------------------------------------------------------------
    @Test
    @WithMockUser(roles = {"ADMIN"})
    void getPromotions_returnsList() throws Exception {
        var dto = new PromotionDTO(1L, "Promo1", "Desc", PromotionType.DISCOUNT, "", "", "", false);
        Mockito.when(promoService.getPromotions()).thenReturn(List.of(dto));

        mvc.perform(get("/promotions"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].id").value(1L))
                .andExpect(jsonPath("$[0].name").value("Promo1"));
    }


    // ------------------------------------------------------------
    // POST /promotions
    // ------------------------------------------------------------
    @Test
    @WithMockUser(roles = {"ADMIN"})
    void createPromotion_returnsCreated() throws Exception {
        var createDTO = new PromotionCreateDTO("PromoX", "Desc", PromotionType.DISCOUNT, "10", ExpirationType.DAY, "WEDNESDAY", List.of(), null, null);
        var savedDTO = new PromotionDTO(2L, "PromoX", "Desc", null, null, null, null, null);

        Mockito.when(promoService.create(any())).thenReturn(savedDTO);

        mvc.perform(post("/promotions")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(createDTO)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(2L))
                .andExpect(jsonPath("$.name").value("PromoX"));
    }


    // ------------------------------------------------------------
    // PATCH /promotions/{id}
    // ------------------------------------------------------------
    @Test
    @WithMockUser(roles = {"ADMIN"})
    void updatePromotion_returnsUpdatedDTO() throws Exception {
        var updateDTO = new PromotionUpdateDTO("NewName", "NewDesc", null, null, null, null, null, null, null);
        var updatedResponse = new PromotionDTO(1L, "NewName", "NewDesc", null, null, null, null, null);

        Mockito.when(promoService.updatePromotion(eq(1L), any()))
                .thenReturn(Optional.of(updatedResponse));

        mvc.perform(patch("/promotions/1")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(updateDTO)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("NewName"));
    }

    @Test
    @WithMockUser(roles = {"ADMIN"})
    void updatePromotion_notFound_returns404() throws Exception {
        var updateDTO = new PromotionUpdateDTO("Name", "Desc", null, null, null, null, null, null, null);

        Mockito.when(promoService.updatePromotion(eq(99L), any()))
                .thenThrow(new ItemNotFoundException("Promotion", 88L));

        mvc.perform(patch("/promotions/99")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(updateDTO)))
                .andExpect(status().isNotFound());
    }

    @Test
    @WithMockUser(roles = {"ADMIN"})
    void deletePromotion_returns200() throws Exception {
        mvc.perform(delete("/promotions/1"))
                .andExpect(status().isOk());

        Mockito.verify(promoService).deletePromotion(1L);
    }

    @Test
    @WithMockUser(roles = {"ADMIN"})
    void deletePromotion_notFound_returns404() throws Exception {
        Mockito.doThrow(new ItemNotFoundException("Promotion", 88L))
                .when(promoService).deletePromotion(88L);

        mvc.perform(delete("/promotions/88"))
                .andExpect(status().isNotFound());
    }
}
