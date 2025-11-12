package ar.uba.fi.ingsoft1.product_example.OrderCombo;

import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

record OrderComboUpdateDTO(Optional<Integer> quantity) {
    public OrderCombo applyTo(OrderCombo orderCombo) {
        quantity.ifPresent(q -> {
            if (q < 1) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "La cantidad debe ser mayor a 0");
            }
            orderCombo.setQuantity(q);
        });
        return orderCombo;
    }
}
