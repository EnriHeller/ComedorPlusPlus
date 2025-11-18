package ar.uba.fi.ingsoft1.product_example.promotions.promotionItems;

import ar.uba.fi.ingsoft1.product_example.promotions.model.ItemType;
import ar.uba.fi.ingsoft1.product_example.promotions.model.PromotionItems;

public record PromotionItemsDTO(
        Long id,
        Long promotionId,
        Long itemId,
        ItemType itemType
) {
    public PromotionItemsDTO(PromotionItems promoItems) {
        this(
                promoItems.getId(),
                promoItems.getPromotion() != null ? promoItems.getPromotion().getId() : null,
                promoItems.getItemId(),
                promoItems.getItemType()
        );
    }
}
