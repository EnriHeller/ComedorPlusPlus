package ar.uba.fi.ingsoft1.product_example.cartComboItem;

import ar.uba.fi.ingsoft1.product_example.cart.Cart;
import ar.uba.fi.ingsoft1.product_example.combo.Combo;
import jakarta.validation.constraints.Positive;
import lombok.NonNull;
import java.util.function.LongFunction;

public record CartComboItemCreateDTO(@Positive @NonNull Integer quantity, long cartId, long comboId) {
    public CartComboItem asCartComboItem(LongFunction<Cart> getCart, LongFunction<Combo> getCombo) {
        return new CartComboItem(getCart.apply(cartId), getCombo.apply(comboId), quantity);
    }
}
