package ar.uba.fi.ingsoft1.product_example.orders;

import java.util.Optional;

record OrderSearchDTO(
        Optional<String> name
) {
}
