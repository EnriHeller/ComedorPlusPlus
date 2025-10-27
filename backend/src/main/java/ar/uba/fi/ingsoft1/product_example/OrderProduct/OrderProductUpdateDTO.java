package ar.uba.fi.ingsoft1.product_example.OrderProduct;

import jakarta.validation.constraints.Positive;

import java.util.Optional;

record OrderProductUpdateDTO(
        @Positive Optional<Integer> quantity
) {
    public OrderProduct applyTo(OrderProduct orderProduct) {
        quantity.ifPresent(orderProduct::setQuantity);
        return orderProduct;
    }
}
