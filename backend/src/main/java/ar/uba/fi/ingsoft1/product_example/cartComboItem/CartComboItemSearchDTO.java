package ar.uba.fi.ingsoft1.product_example.cartComboItem;

import java.util.Optional;

public record CartComboItemSearchDTO(
        Optional<Long> cartId,
        Optional<Long> comboId
) {
}
