package ar.uba.fi.ingsoft1.product_example.promotions.promotionItems;

import ar.uba.fi.ingsoft1.product_example.promotions.model.ItemType;
import ar.uba.fi.ingsoft1.product_example.promotions.model.Promotion;
import ar.uba.fi.ingsoft1.product_example.promotions.model.PromotionItems;

public record PromotionItemsDTO(
        Long id,
        Promotion promotion,
        Long itemId,
        ItemType itemType
) {

    public PromotionItemsDTO(PromotionItems promoItems) {
        this(
                promoItems.getId(),
                promoItems.getPromotion(),
                promoItems.getItemId(),
                promoItems.getItemType()
        );
    }
}
