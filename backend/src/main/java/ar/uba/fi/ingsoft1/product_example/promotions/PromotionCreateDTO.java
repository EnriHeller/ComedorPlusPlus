package ar.uba.fi.ingsoft1.product_example.promotions;

import ar.uba.fi.ingsoft1.product_example.promotions.expirations.ExpirationType;
import ar.uba.fi.ingsoft1.product_example.promotions.model.Promotion;
import ar.uba.fi.ingsoft1.product_example.promotions.model.PromotionType;
import ar.uba.fi.ingsoft1.product_example.promotions.promotionItems.PromotionItemsCreateDTO;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.NonNull;

import java.util.Date;
import java.util.List;

public record PromotionCreateDTO(
        @NotBlank @NonNull String name,
        @NotBlank @NonNull String description,
        @NotNull PromotionType type,
        @NotNull String params,
        @NotNull ExpirationType expirationType,
        @NotNull String expirationValue,
        @NotNull List<PromotionItemsCreateDTO> items,

        String photo,
        String photoUrl
) {
    public Promotion asPromotion() {
        return new Promotion(name,description, type, params, expirationType, expirationValue, photo, photoUrl);
    }
}
