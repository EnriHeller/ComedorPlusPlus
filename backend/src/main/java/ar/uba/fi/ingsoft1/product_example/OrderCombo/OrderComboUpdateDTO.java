package ar.uba.fi.ingsoft1.product_example.OrderCombo;

import java.util.Optional;

record OrderComboUpdateDTO(
        Optional<Integer> quantity
) {
    public OrderCombo applyTo(OrderCombo orderCombo) {
        quantity.ifPresent(orderCombo::setQuantity);
        return orderCombo;
    }
}
