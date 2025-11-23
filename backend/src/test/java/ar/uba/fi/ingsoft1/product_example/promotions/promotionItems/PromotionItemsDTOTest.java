package ar.uba.fi.ingsoft1.product_example.promotions.promotionItems;

import ar.uba.fi.ingsoft1.product_example.promotions.model.ItemType;
import ar.uba.fi.ingsoft1.product_example.promotions.model.Promotion;
import ar.uba.fi.ingsoft1.product_example.promotions.model.PromotionItems;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class PromotionItemsDTOTest {

    @Test
    void buildsFromPromotionItems() {
        var promo = new Promotion();
        promo.setId(9L);

        var pi = new PromotionItems(promo, 3L, ItemType.TAG);
        pi.setId(1L);

        var dto = new PromotionItemsDTO(pi);

        assertEquals(1L, dto.id());
        assertEquals(9L, dto.promotionId());
        assertEquals(3L, dto.itemId());
        assertEquals(ItemType.TAG, dto.itemType());
    }
}
