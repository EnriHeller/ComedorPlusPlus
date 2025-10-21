package ar.uba.fi.ingsoft1.product_example.orders;

import lombok.NonNull;
import org.springframework.validation.annotation.Validated;

@Validated
public record OrderCreateDTO(
        @NonNull String name,
        @Validated @NonNull Integer price

) {
    public Order asOrder() {
        return new Order(name, price);
    }
}
