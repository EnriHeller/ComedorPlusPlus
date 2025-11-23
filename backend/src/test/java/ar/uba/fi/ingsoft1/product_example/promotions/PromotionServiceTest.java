package ar.uba.fi.ingsoft1.product_example.promotions;

import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
import ar.uba.fi.ingsoft1.product_example.promotions.PromotionCreateDTO;
import ar.uba.fi.ingsoft1.product_example.promotions.PromotionDTO;
import ar.uba.fi.ingsoft1.product_example.promotions.PromotionRepository;
import ar.uba.fi.ingsoft1.product_example.promotions.PromotionService;
import ar.uba.fi.ingsoft1.product_example.promotions.PromotionUpdateDTO;
import ar.uba.fi.ingsoft1.product_example.promotions.expirations.ExpirationType;
import ar.uba.fi.ingsoft1.product_example.promotions.model.ItemType;
import ar.uba.fi.ingsoft1.product_example.promotions.model.Promotion;
import ar.uba.fi.ingsoft1.product_example.promotions.model.PromotionItems;
import ar.uba.fi.ingsoft1.product_example.promotions.model.PromotionType;
import ar.uba.fi.ingsoft1.product_example.promotions.promotionItems.PromotionItemsDTO;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

class PromotionServiceTest {

    private PromotionRepository promotionRepository;
    private PromotionService promotionService;

    @BeforeEach
    void setup() {
        promotionRepository = mock(PromotionRepository.class);
        promotionService = new PromotionService(promotionRepository);
    }

    @Test
    void create_savesPromotionDayAndReturnsDTO() {
        Promotion promo = new Promotion();
        promo.setId(1L);

        var itemStub = mock(ar.uba.fi.ingsoft1.product_example.promotions.promotionItems.PromotionItemsCreateDTO.class);
        PromotionItems promoItem = new PromotionItems();

        when(itemStub.asPromotionItems(any())).thenReturn(promoItem);

        PromotionCreateDTO dto = new PromotionCreateDTO(
                "Promo Test",
                "",
                PromotionType.DISCOUNT,
                "10",
                ExpirationType.DAY,
                "WEDNESDAY",
                List.of(itemStub),
                "",
                ""
        );

        when(promotionRepository.save(any())).thenAnswer(invocation -> {
            Promotion p = invocation.getArgument(0);
            p.setId(1L);
            return p;
        });


        PromotionDTO result = promotionService.create(dto);

        verify(promotionRepository).save(any(Promotion.class));
        assertEquals(1L, result.id());
        assertEquals("Promo Test", result.name());
    }


    @Test
    void create_savesPromotionHourAndReturnsDTO() {
        Promotion promo = new Promotion();
        promo.setId(1L);

        var itemStub = mock(ar.uba.fi.ingsoft1.product_example.promotions.promotionItems.PromotionItemsCreateDTO.class);
        PromotionItems promoItem = new PromotionItems();

        when(itemStub.asPromotionItems(any())).thenReturn(promoItem);

        PromotionCreateDTO dto = new PromotionCreateDTO(
                "Promo Test",
                "",
                PromotionType.DISCOUNT,
                "10",
                ExpirationType.HOUR,
                "10:30,10:45",
                List.of(itemStub),
                "",
                ""
        );

        when(promotionRepository.save(any())).thenAnswer(invocation -> {
            Promotion p = invocation.getArgument(0);
            p.setId(1L);
            return p;
        });


        PromotionDTO result = promotionService.create(dto);

        verify(promotionRepository).save(any(Promotion.class));
        assertEquals(1L, result.id());
        assertEquals("Promo Test", result.name());
    }

    @Test
    void getPromotions_returnsAllMappedDTOs() {
        Promotion p1 = new Promotion();
        p1.setId(1L);
        p1.setName("A");

        Promotion p2 = new Promotion();
        p2.setId(2L);
        p2.setName("B");

        when(promotionRepository.findAll()).thenReturn(List.of(p1, p2));

        List<PromotionDTO> result = promotionService.getPromotions();

        assertThat(result).hasSize(2);
        assertThat(result).extracting("name").containsExactly("A", "B");
    }

    @Test
    void updatePromotion_updatesExistingPromotion() throws Exception {
        Promotion promo = new Promotion();
        promo.setId(5L);
        promo.setName("Old");

        PromotionUpdateDTO update = mock(PromotionUpdateDTO.class);

        when(promotionRepository.findById(5L)).thenReturn(Optional.of(promo));
        when(promotionRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        PromotionDTO result = promotionService.updatePromotion(5L, update).orElseThrow();

        verify(update).applyTo(promo);
        assertEquals(5L, result.id());
    }

    @Test
    void updatePromotion_throwsIfNotFound() {
        when(promotionRepository.findById(any())).thenReturn(Optional.empty());

        PromotionUpdateDTO update = mock(PromotionUpdateDTO.class);

        assertThrows(ItemNotFoundException.class, () ->
                promotionService.updatePromotion(9L, update)
        );

        verify(promotionRepository, never()).save(any());
    }

    @Test
    void deletePromotion_deletesWhenExists() throws Exception {
        when(promotionRepository.existsById(3L)).thenReturn(true);

        promotionService.deletePromotion(3L);

        verify(promotionRepository).deleteById(3L);
    }

    @Test
    void deletePromotion_throwsWhenNotExists() {
        when(promotionRepository.existsById(7L)).thenReturn(false);

        assertThrows(ItemNotFoundException.class, () ->
                promotionService.deletePromotion(7L)
        );

        verify(promotionRepository, never()).deleteById(any());
    }

    @Test
    void getActivePromotions_returnsOnlyNonExpired() {
        Promotion active = mock(Promotion.class);
        when(active.isExpired()).thenReturn(false);

        Promotion expired = mock(Promotion.class);
        when(expired.isExpired()).thenReturn(true);

        when(promotionRepository.findAll()).thenReturn(List.of(active, expired));

        List<Promotion> result = promotionService.getActivePromotions();

        assertThat(result).containsExactly(active);
    }

    @Test
    void appliesFieldsCorrectly() {
        var promo = new Promotion();
        promo.setName("Old");
        promo.setItems(new ArrayList<>(List.of(new PromotionItems(promo, 99L, ItemType.PRODUCT))));

        var update = new PromotionUpdateDTO(
            "NewName",
            "NewDesc",
            PromotionType.NXM,
            "3,2",
            ExpirationType.DATE,
            "2025-01-01",
            "photo.png",
            "url",
            List.of(new PromotionItemsDTO(1L, 10L, 5L, ItemType.COMBO))
        );

        var result = update.applyTo(promo);

        assertEquals("NewName", result.getName());
        assertEquals("NewDesc", result.getDescription());
        assertEquals(PromotionType.NXM, result.getType());
        assertEquals("3,2", result.getParams());
        assertEquals(ExpirationType.DATE, result.getExpirationType());
        assertEquals("2025-01-01", result.getExpirationValue());
        assertEquals("photo.png", result.getPhoto());
        assertEquals("url", result.getPhotoUrl());

        assertEquals(1, result.getItems().size());
        assertEquals(5L, result.getItems().get(0).getItemId());
    }

    @Test
    void nullFieldsDoNotOverwrite() {
        var promo = new Promotion();
        promo.setName("Old");

        var update = new PromotionUpdateDTO(
            null, null, null, null, null, null, null, null, null
        );

        update.applyTo(promo);

        assertEquals("Old", promo.getName());
    }
}
