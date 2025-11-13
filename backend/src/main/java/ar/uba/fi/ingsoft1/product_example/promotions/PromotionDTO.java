package ar.uba.fi.ingsoft1.product_example.promotions;

import ar.uba.fi.ingsoft1.product_example.promotions.model.Promotion;
import ar.uba.fi.ingsoft1.product_example.promotions.model.PromotionType;

public record PromotionDTO(
         Long id,
         String name,
         String description,
         PromotionType type,
         String params,
         String photo,
         String photoUrl,
         Boolean isExpired
) {

    public PromotionDTO(Promotion promotion) {
        this(
                promotion.getId(),
                promotion.getName(),
                promotion.getDescription(),
                promotion.getType(),
                promotion.getParams(),
                promotion.getPhoto(),
                promotion.getPhotoUrl(),
                promotion.isExpired()
        );
    }
}
