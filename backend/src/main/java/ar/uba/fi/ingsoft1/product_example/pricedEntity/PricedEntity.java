package ar.uba.fi.ingsoft1.product_example.pricedEntity;

import ar.uba.fi.ingsoft1.product_example.tag.Tag;

import java.util.Set;

public interface PricedEntity {
    Double getPrice();
    String getName();
    Set<Tag> getTags();
    Long getId();
}
