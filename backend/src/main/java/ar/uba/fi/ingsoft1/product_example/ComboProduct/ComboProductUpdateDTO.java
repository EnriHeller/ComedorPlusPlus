package ar.uba.fi.ingsoft1.product_example.ComboProduct;

import java.util.Optional;
import jakarta.validation.constraints.Positive;

record ComboProductUpdateDTO(Optional<@Positive Integer> quantity) {
    public ComboProduct applyTo(ComboProduct comboProduct) {
        quantity.ifPresent(comboProduct::setQuantity);
        return comboProduct;
    }
}
