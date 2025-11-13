package ar.uba.fi.ingsoft1.product_example.pricedItem;

import ar.uba.fi.ingsoft1.product_example.pricedEntity.PricedEntity;

public interface PricedItem {
    Long getId();
    PricedEntity getEntity();
    Integer getQuantity();
    Double getSubtotal();
}
