package ar.uba.fi.ingsoft1.product_example.OrderCombo;

import ar.uba.fi.ingsoft1.product_example.orders.Order;
import ar.uba.fi.ingsoft1.product_example.combo.Combo;
import lombok.NonNull;
import org.springframework.validation.annotation.Validated;

import java.util.function.LongFunction;

record OrderComboCreateDTO(
        @Validated @NonNull Integer quantity,
        long orderId,
        long comboId
) {
    public OrderCombo asOrderCombo(LongFunction<Order> getOrder, LongFunction<Combo> getCombo) {
        return new OrderCombo(getOrder.apply(orderId), getCombo.apply(comboId), quantity);
    }
}
