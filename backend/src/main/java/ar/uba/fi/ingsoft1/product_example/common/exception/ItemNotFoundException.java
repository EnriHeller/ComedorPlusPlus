package ar.uba.fi.ingsoft1.product_example.common.exception;

import ar.uba.fi.ingsoft1.product_example.ComboProduct.ComboProductPK;

public class ItemNotFoundException extends Exception {
    public ItemNotFoundException(String entity, Long id) {
        super(String.format("Failed to find %s with id %s", entity, id));
    }
    public ItemNotFoundException(String entity, ComboProductPK id) {
        super(String.format("Failed to find %s with id %s %s", entity, id.getComboId(),id.getProductId()));
    }
}
