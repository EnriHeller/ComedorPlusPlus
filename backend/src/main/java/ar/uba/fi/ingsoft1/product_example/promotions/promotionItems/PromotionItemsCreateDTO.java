package ar.uba.fi.ingsoft1.product_example.promotions.promotionItems;

import ar.uba.fi.ingsoft1.product_example.promotions.model.ItemType;
import ar.uba.fi.ingsoft1.product_example.promotions.model.Promotion;
import ar.uba.fi.ingsoft1.product_example.promotions.model.PromotionItems;

public record PromotionItemsCreateDTO(
        Long itemId,
        ItemType itemType
) {
    public PromotionItems asPromotionItems(Promotion promotion) {
        return new PromotionItems(promotion, itemId, itemType);
    }
}

