package ar.uba.fi.ingsoft1.product_example.promotions.model;

import ar.uba.fi.ingsoft1.product_example.pricedItem.PricedItem;

import java.util.List;

public interface PromotionsStrategy {
    double apply(List<PricedItem> cartItems, PricedItem item);
}