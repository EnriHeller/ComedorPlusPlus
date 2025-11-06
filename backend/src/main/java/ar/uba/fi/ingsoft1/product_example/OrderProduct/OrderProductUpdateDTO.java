package ar.uba.fi.ingsoft1.product_example.OrderProduct;

import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.Optional;

record OrderProductUpdateDTO(Optional<Integer> quantity) {
    public OrderProduct applyTo(OrderProduct orderProduct) {
        quantity.ifPresent(q -> {
            if (q < 1) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "La cantidad debe ser mayor a 0");
            }
            orderProduct.setQuantity(q);
        });
        return orderProduct;
    }
}
