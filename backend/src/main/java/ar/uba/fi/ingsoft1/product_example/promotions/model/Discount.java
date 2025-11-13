package ar.uba.fi.ingsoft1.product_example.promotions.model;

import ar.uba.fi.ingsoft1.product_example.pricedItem.PricedItem;

import java.util.List;

public class Discount implements PromotionsStrategy {
    private Integer value;

    public Discount(String params) {
        String numeric = params.replace("%", "").trim();
        this.value = Integer.parseInt(numeric);
    }

    @Override
    public double apply(List<PricedItem> cartItems, PricedItem item) {
        return item.getEntity().getPrice() * item.getQuantity() * (1 - value / 100.0);
    }
}


