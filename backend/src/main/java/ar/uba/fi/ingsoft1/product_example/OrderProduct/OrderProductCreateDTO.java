package ar.uba.fi.ingsoft1.product_example.OrderProduct;

import ar.uba.fi.ingsoft1.product_example.orders.Order;
import ar.uba.fi.ingsoft1.product_example.products.Product;
import jakarta.validation.constraints.Positive;
import lombok.NonNull;
import org.springframework.validation.annotation.Validated;

import java.util.function.LongFunction;

@Validated
record OrderProductCreateDTO(
        @Positive @NonNull Integer quantity,
        long orderId,
        long productId
) {
    public OrderProduct asOrderProduct(LongFunction<Order> getOrder, LongFunction<Product> getProduct) {
        return new OrderProduct(getOrder.apply(orderId), getProduct.apply(productId), quantity);
    }
}
