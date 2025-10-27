package ar.uba.fi.ingsoft1.product_example.orders;

import lombok.NonNull;
import org.springframework.validation.annotation.Validated;

import jakarta.validation.constraints.PositiveOrZero;

@Validated
public record OrderCreateDTO(
        @NonNull String name,
        @NonNull @PositiveOrZero Integer price
) {
    public Order asOrder() {
        return new Order(name, price);
    }
}
