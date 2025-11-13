package ar.uba.fi.ingsoft1.product_example.promotions;

import ar.uba.fi.ingsoft1.product_example.promotions.expirations.ExpirationType;
import ar.uba.fi.ingsoft1.product_example.promotions.model.Promotion;
import ar.uba.fi.ingsoft1.product_example.promotions.model.PromotionItems;
import ar.uba.fi.ingsoft1.product_example.promotions.model.PromotionType;
import ar.uba.fi.ingsoft1.product_example.promotions.promotionItems.PromotionItemsDTO;

import java.util.Date;
import java.util.List;

public record PromotionUpdateDTO(
        String name,
        String description,
        PromotionType type,
        String params,
        ExpirationType expirationType,
        Date expirationValue,
        String photo,
        String photoUrl,
        List<PromotionItemsDTO> items
) {
    public Promotion applyTo(Promotion promotion) {
        if (name != null) promotion.setName(name);
        if (description != null) promotion.setDescription(description);
        if (type != null) promotion.setType(type);
        if (params != null) promotion.setParams(params);
        if (expirationType != null) promotion.setExpirationType(expirationType);
        if (expirationValue != null) promotion.setExpirationValue(expirationValue);
        if (photo != null) promotion.setPhoto(photo);
        if (photoUrl != null) promotion.setPhotoUrl(photoUrl);
        if (items != null) {
            promotion.getItems().clear();
            for (PromotionItemsDTO itemDto : items) {
                promotion.getItems().add(
                        new PromotionItems(promotion, itemDto.itemId(), itemDto.itemType())
                );
            }
        }
        return promotion;
    }
}
