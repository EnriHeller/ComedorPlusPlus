package ar.uba.fi.ingsoft1.product_example.cart;

import java.util.Optional;

public record CartSearchDTO(
        Optional<Long> userId
) {
}
