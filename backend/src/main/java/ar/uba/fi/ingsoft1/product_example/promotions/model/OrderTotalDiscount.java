package ar.uba.fi.ingsoft1.product_example.promotions.model;

import ar.uba.fi.ingsoft1.product_example.pricedItem.PricedItem;
import java.util.List;

public class OrderTotalDiscount implements PromotionsStrategy {

    private final double minAmount;
    private final double percentage;

    public OrderTotalDiscount(String params) {
        // formato "4000,20"
        var parts = params.split(",");
        this.minAmount = Double.parseDouble(parts[0]);
        this.percentage = Double.parseDouble(parts[1]);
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
