package ar.uba.fi.ingsoft1.product_example.cartProductItem;
import ar.uba.fi.ingsoft1.product_example.cart.Cart;
import ar.uba.fi.ingsoft1.product_example.products.Product;
import jakarta.validation.constraints.Positive;
import lombok.NonNull;

import java.util.function.LongFunction;

public record CartProductItemCreateDTO(@Positive @NonNull Integer quantity, long cartId, long productId) {
    public CartProductItem asCartProductItem(LongFunction<Cart> getCart, LongFunction<Product> getProduct) {
        return new CartProductItem(getCart.apply(cartId), getProduct.apply(productId), quantity);
    }
}
