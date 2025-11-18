package ar.uba.fi.ingsoft1.product_example.cartProductItem;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

import java.util.Optional;

public record CartProductItemUpdateDTO(
        @NotNull Long productId,
        @NotNull Long cartId,
        Optional<@Positive Integer> quantity
) {
    public CartProductItem applyTo(CartProductItem item) {
        quantity.ifPresent(item::setQuantity);
        return item;
    }
}

