package ar.uba.fi.ingsoft1.product_example.promotions.model;

import ar.uba.fi.ingsoft1.product_example.pricedItem.PricedItem;
import java.util.List;

public class OrderTotalDiscount implements PromotionsStrategy {

    private final double minAmount;
    private final double percentage;

    public OrderTotalDiscount(String params) {
        var parts = params.split(",");
        this.minAmount = Double.parseDouble(parts[0]);
        this.percentage = Double.parseDouble(parts[1]);

        if (this.minAmount <= 0 ||  this.percentage <= 0 || this.percentage > 100) {
            throw new IllegalArgumentException("Invalid parameters");
        }
    }

    @Override
    public double apply(List<PricedItem> cartItems, PricedItem item) {
        double total = cartItems.stream()
                .mapToDouble(ci -> ci.getEntity().getPrice() * ci.getQuantity())
                .sum();

        if (total < minAmount) {
            return item.getEntity().getPrice() * item.getQuantity();
        }

        double discountedTotal = total * (1 - percentage / 100.0);

        int totalItems = cartItems.stream().mapToInt(PricedItem::getQuantity).sum();

        double discountPerUnit = discountedTotal / totalItems;

        return discountPerUnit * item.getQuantity();
    }
}
