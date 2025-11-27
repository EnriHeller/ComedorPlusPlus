package ar.uba.fi.ingsoft1.product_example.promotions.model;

import ar.uba.fi.ingsoft1.product_example.pricedItem.PricedItem;

import java.security.InvalidParameterException;
import java.util.List;

public class NxM implements PromotionsStrategy {
    private Integer n;
    private Integer m;

    public NxM(String params) {
        var values = params.split(",");
        this.n = Integer.parseInt(values[0]);
        this.m = Integer.parseInt(values[1]);
        if (n < m || m <= 0 || n <= 0 || n == m) {
            throw new InvalidParameterException("Invalid n or m");
        }
    }

    @Override
    public double apply(List<PricedItem> cartItems, PricedItem item) {
        int qty = item.getQuantity();
        int sets = qty / n;
        int remaining = qty % n;
        return (sets * m + remaining) * item.getEntity().getPrice();
    }
}
