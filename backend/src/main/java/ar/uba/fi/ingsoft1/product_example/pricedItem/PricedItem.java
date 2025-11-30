package ar.uba.fi.ingsoft1.product_example.pricedItem;

import ar.uba.fi.ingsoft1.product_example.cart.Cart;
import ar.uba.fi.ingsoft1.product_example.combo.Combo;
import ar.uba.fi.ingsoft1.product_example.pricedEntity.PricedEntity;
import ar.uba.fi.ingsoft1.product_example.promotions.model.Promotion;
import ar.uba.fi.ingsoft1.product_example.promotions.model.PromotionType;
import ar.uba.fi.ingsoft1.product_example.promotions.model.PromotionsStrategy;
import ar.uba.fi.ingsoft1.product_example.tag.Tag;

import java.util.List;
import java.util.Set;

public interface PricedItem {
    Cart getCart();
    Long getId();
    PricedEntity getEntity();
    Integer getQuantity();
    int countProducts(Long productId);
    int countIngredients(Long ingredientId);

    default Double getSubtotal() {
        PricedEntity entity = getEntity();
        return entity.getPrice() * getQuantity();
    }

    default boolean tagApplies(Long tagId) {
        PricedEntity entity = getEntity();
        Set<Tag> tags = entity.getTags();
        for (Tag tag : tags) {
            if (tag.getId().equals(tagId)) {
                return true;
            }
        }
        return false;
    }

    default Double getSubtotal(List<PricedItem> cartItems, List<Promotion> activePromotions) {
        double base = getSubtotal();
        double finalPrice = base;

        List<Promotion> applicable = activePromotions.stream().filter(promo -> {
            if (promo.isExpired())
                return false;

            if (promo.getType() == PromotionType.ORDER_TOTAL_DISCOUNT || promo.getType() == PromotionType.FIUBADISCOUNT)
                return true;

            return promo.getItems().stream().anyMatch(pi -> {
                switch (pi.getItemType()) {
                    case PRODUCT :
                        return pi.getItemId().equals(getEntity().getId());
                    case COMBO :
                        return getEntity() instanceof Combo && pi.getItemId().equals(getEntity().getId());
                    case TAG :
                        return tagApplies(pi.getItemId());
                    default :
                        return false;
                }
            });
        }).toList();

        for (Promotion promo : applicable) {
            PromotionsStrategy strategy = promo.getStrategy();
            finalPrice = strategy.apply(cartItems, this);
        }

        return finalPrice;
    }
}
