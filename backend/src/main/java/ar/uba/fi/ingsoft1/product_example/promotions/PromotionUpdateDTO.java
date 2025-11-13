package ar.uba.fi.ingsoft1.product_example.promotions;

import ar.uba.fi.ingsoft1.product_example.promotions.expirations.ExpirationType;
import ar.uba.fi.ingsoft1.product_example.promotions.model.Promotion;
import ar.uba.fi.ingsoft1.product_example.promotions.model.PromotionItems;
import ar.uba.fi.ingsoft1.product_example.promotions.model.PromotionType;
import ar.uba.fi.ingsoft1.product_example.promotions.promotionItems.PromotionItemsDTO;

import java.util.Date;
import java.util.List;
import java.util.Optional;

public record PromotionUpdateDTO(
        Optional<String> name,
        Optional<String> description,
        Optional<PromotionType> type,
        Optional<String> params,
        Optional<ExpirationType> expirationType,
        Optional<Date> expirationValue,
        Optional<String> photo,
        Optional<String> photoUrl,
        Optional<List<PromotionItemsDTO>> items
) {

    public Promotion applyTo(Promotion promotion) {
        name.ifPresent(promotion::setName);
        photo.ifPresent(promotion::setPhoto);
        description.ifPresent(promotion::setDescription);
        type.ifPresent(promotion::setType);
        params.ifPresent(promotion::setParams);
        expirationType.ifPresent(promotion::setExpirationType);
        expirationValue.ifPresent(promotion::setExpirationValue);
        photoUrl.ifPresent(promotion::setPhotoUrl);
        items.ifPresent(newItems -> {
            promotion.getItems().clear();
            for (PromotionItemsDTO itemDto : newItems) {
                promotion.getItems().add(
                        new PromotionItems(promotion, itemDto.itemId(), itemDto.itemType())
                );
            }
        });
        return promotion;
    }
}
