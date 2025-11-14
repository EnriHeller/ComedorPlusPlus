package ar.uba.fi.ingsoft1.product_example.cart;

import ar.uba.fi.ingsoft1.product_example.user.User;
import jakarta.validation.constraints.NotNull;

import java.util.ArrayList;
import java.util.function.LongFunction;

public record CartCreateDTO(@NotNull long userId) {
    public Cart asCart(LongFunction<User> getUser) {
        return new Cart(getUser.apply(userId));
    }
}
