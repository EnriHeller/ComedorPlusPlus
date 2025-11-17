package ar.uba.fi.ingsoft1.product_example.cartProductItem;

import jakarta.validation.constraints.NotNull;

public record CartProductItemDeleteDTO(
        @NotNull Long productId,
        @NotNull Long cartId) {

}
