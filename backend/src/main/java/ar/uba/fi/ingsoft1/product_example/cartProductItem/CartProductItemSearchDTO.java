package ar.uba.fi.ingsoft1.product_example.cartProductItem;

import java.util.Optional;

public record CartProductItemSearchDTO(
        Optional<Long> cartId,
        Optional<Long> productId
) {}
