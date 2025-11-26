package ar.uba.fi.ingsoft1.product_example.orders.state;

import ar.uba.fi.ingsoft1.product_example.orders.Order;
import ar.uba.fi.ingsoft1.product_example.orders.OrderStatus;

public interface OrderState {
    void toProcessing(Order order);
    void toReady(Order order);
    void toCompleted(Order order);
    void cancel(Order order);
    OrderStatus getStatus();
}
