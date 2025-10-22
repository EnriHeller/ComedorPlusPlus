package ar.uba.fi.ingsoft1.product_example.OrderProduct;

import java.util.Optional;

record OrderProductUpdateDTO(
        Optional<Integer> quantity
) {
    public OrderProduct applyTo(OrderProduct orderProduct) {
        quantity.ifPresent(orderProduct::setQuantity);
        return orderProduct;
    }
}
