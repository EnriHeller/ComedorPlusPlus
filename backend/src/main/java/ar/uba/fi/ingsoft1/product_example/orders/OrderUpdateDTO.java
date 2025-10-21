package ar.uba.fi.ingsoft1.product_example.orders;

import java.util.Optional;

record OrderUpdateDTO(
        Optional<OrderStatus> status,
        Optional<Integer> price
) {
    public Order applyTo(Order order) {
        status.ifPresent(order::setStatus);
        price.ifPresent(order::setPrice);
        return order;
    }
}
