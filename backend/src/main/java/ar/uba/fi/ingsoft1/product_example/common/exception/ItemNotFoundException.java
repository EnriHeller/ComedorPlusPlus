package ar.uba.fi.ingsoft1.product_example.common.exception;

import ar.uba.fi.ingsoft1.product_example.ComboProduct.ComboProductPK;
import ar.uba.fi.ingsoft1.product_example.OrderCombo.OrderCombo;
import ar.uba.fi.ingsoft1.product_example.OrderCombo.OrderComboPK;
import ar.uba.fi.ingsoft1.product_example.OrderProduct.OrderProduct;
import ar.uba.fi.ingsoft1.product_example.OrderProduct.OrderProductPK;
import ar.uba.fi.ingsoft1.product_example.ProductIngredient.ProductIngredientPK;

public class ItemNotFoundException extends Exception {
    public ItemNotFoundException(String entity, Long id) {
        super(String.format("Failed to find %s with id %s", entity, id));
    }
    public ItemNotFoundException(String entity, ComboProductPK id) {
        super(String.format("Failed to find %s with id %s %s", entity, id.getComboId(), id.getProductId()));
    }
    public ItemNotFoundException(String entity, ProductIngredientPK id) {
        super(String.format("Failed to find %s with id %s %s", entity, id.getIngredientId(), id.getProductId()));
    }
    public ItemNotFoundException(String entity, OrderProductPK id) {
        super(String.format("Failed to find %s with id %s %s", entity, id.getOrderId(), id.getProductId()));
    }
    public ItemNotFoundException(String entity, OrderComboPK id) {
        super(String.format("Failed to find %s with id %s %s", entity, id.getOrderId(), id.getComboId()));
    }
}
