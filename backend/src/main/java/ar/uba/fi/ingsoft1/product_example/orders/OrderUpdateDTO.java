package ar.uba.fi.ingsoft1.product_example.orders;

import java.util.Optional;

import jakarta.validation.constraints.PositiveOrZero;

record OrderUpdateDTO(
        Optional<OrderStatus> status,
        @PositiveOrZero Optional<Integer> price
) {
    public Order applyTo(Order order) {
        status.ifPresent(order::setStatus);
        price.ifPresent(order::setPrice);
        return order;
    }
}
