package ar.uba.fi.ingsoft1.product_example.promotions.model;

import ar.uba.fi.ingsoft1.product_example.pricedItem.PricedItem;

import java.security.InvalidParameterException;
import java.util.List;

public class FiubaDiscount implements PromotionsStrategy {
    private Integer value;

    public FiubaDiscount(String params) {
        String numeric = params.replace("%", "").trim();
        this.value = Integer.parseInt(numeric);
        if (value <= 0 || value > 100) {
            throw new InvalidParameterException("Invalid discount value");
        }
    }

    private boolean isFiubaEmail(String email) {
        if (email == null) return false;
        String lower = email.toLowerCase();
        return lower.endsWith("@fi.uba.ar");
    }

    @Override
    public double apply(List<PricedItem> cartItems, PricedItem item) {
        var cart = item.getCart();
        if (cart == null) return item.getEntity().getPrice() * item.getQuantity();

        var user = cart.getUser();
        if (user == null || user.getEmail() == null)
            return item.getEntity().getPrice() * item.getQuantity();

        boolean eligible = isFiubaEmail(user.getEmail());

        if (!eligible) return item.getEntity().getPrice() * item.getQuantity();

        double total = cartItems.stream().mapToDouble(ci -> ci.getEntity().getPrice() * ci.getQuantity()).sum();

        double discountedTotal = total * (1 - value / 100.0);

        int totalItems = cartItems.stream().mapToInt(PricedItem::getQuantity).sum();

        double discountPerUnit = discountedTotal / totalItems;

        return discountPerUnit * item.getQuantity();
    }

}
