package ar.uba.fi.ingsoft1.product_example.promotions.model;

import ar.uba.fi.ingsoft1.product_example.pricedItem.PricedItem;

import java.util.List;

public class FreeItem implements PromotionsStrategy {
    private Long triggerId;
    private Long freeItemId;

    public FreeItem(String params) {
        var values = params.split(",");
        this.triggerId = Long.parseLong(values[0]);
        this.freeItemId = Long.parseLong(values[1]);
    }

    @Override
    public double apply(List<PricedItem> cartItems, PricedItem item) {
        if (!item.getEntity().getId().equals(freeItemId)) {
            return item.getQuantity() * item.getEntity().getPrice();
        }

        PricedItem triggerItem = cartItems.stream()
                .filter(ci -> ci.getEntity().getId().equals(triggerId))
                .findFirst().orElse(null);

        PricedItem giftItem = cartItems.stream()
                .filter(ci -> ci.getEntity().getId().equals(freeItemId))
                .findFirst().orElse(null);

        if (triggerItem == null || giftItem == null) {
            return item.getQuantity() * item.getEntity().getPrice();
        }

        int freeQty = Math.min(triggerItem.getQuantity(), giftItem.getQuantity());
        int paidQty = giftItem.getQuantity() - freeQty;

        cartItems.remove(triggerItem);
        cartItems.remove(giftItem);

        return paidQty * item.getEntity().getPrice();
    }
}
