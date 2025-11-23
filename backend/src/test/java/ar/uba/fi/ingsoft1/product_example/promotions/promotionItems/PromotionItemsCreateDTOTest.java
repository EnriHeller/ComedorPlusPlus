package ar.uba.fi.ingsoft1.product_example.promotions.promotionItems;

import ar.uba.fi.ingsoft1.product_example.promotions.model.ItemType;
import ar.uba.fi.ingsoft1.product_example.promotions.model.Promotion;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class PromotionItemsCreateDTOTest {

    @Test
    void buildsPromotionItemsCorrectly() {
        var dto = new PromotionItemsCreateDTO(5L, ItemType.PRODUCT);
        var promo = new Promotion();

        var result = dto.asPromotionItems(promo);

        assertEquals(5L, result.getItemId());
        assertEquals(ItemType.PRODUCT, result.getItemType());
        assertEquals(promo, result.getPromotion());
    }
}
