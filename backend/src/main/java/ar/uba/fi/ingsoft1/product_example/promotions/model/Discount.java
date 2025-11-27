package ar.uba.fi.ingsoft1.product_example.promotions.model;

import ar.uba.fi.ingsoft1.product_example.pricedItem.PricedItem;

import java.security.InvalidParameterException;
import java.util.List;

public class Discount implements PromotionsStrategy {
    private Integer value;

    public Discount(String params) {
        String numeric = params.replace("%", "").trim();
        this.value = Integer.parseInt(numeric);
        if (value <= 0 || value > 100) {
            throw new InvalidParameterException("Invalid discount value");
        }
    }

    @Override
    public double apply(List<PricedItem> cartItems, PricedItem item) {
        return item.getEntity().getPrice() * item.getQuantity() * (1 - value / 100.0);
    }
}


