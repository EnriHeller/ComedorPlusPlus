package ar.uba.fi.ingsoft1.product_example.OrderProduct;

import java.util.Optional;

record OrderProductSearchDTO(
        Optional<Long> orderId
) {}
