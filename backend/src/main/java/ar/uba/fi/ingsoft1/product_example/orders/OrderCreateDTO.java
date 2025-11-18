package ar.uba.fi.ingsoft1.product_example.orders;

import org.springframework.validation.annotation.Validated;

import jakarta.validation.constraints.PositiveOrZero;
import lombok.NonNull;

@Validated
public record OrderCreateDTO(@NonNull String name, @NonNull @PositiveOrZero Double price, @NonNull Long userId) {
    public Order asOrder() {
        return new Order(name, price, userId);
    }
}
