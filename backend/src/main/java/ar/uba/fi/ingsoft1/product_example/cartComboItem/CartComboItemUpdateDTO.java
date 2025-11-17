package ar.uba.fi.ingsoft1.product_example.cartComboItem;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

import java.util.Optional;

public record CartComboItemUpdateDTO(
        @NotNull Long comboId,
        @NotNull Long cartId,
        Optional<@Positive Integer> quantity
) {
    public CartComboItem applyTo(CartComboItem item) {
        quantity.ifPresent(item::setQuantity);
        return item;
    }
}
