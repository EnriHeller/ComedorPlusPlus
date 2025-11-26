package ar.uba.fi.ingsoft1.product_example.orders.state;

import ar.uba.fi.ingsoft1.product_example.orders.Order;
import ar.uba.fi.ingsoft1.product_example.orders.OrderStatus;

public class CanceledState implements OrderState {
    @Override
    public void toProcessing(Order order) {
        throw new IllegalStateException("El pedido está cancelado");
    }

    @Override
    public void toReady(Order order) {
        throw new IllegalStateException("El pedido está cancelado");
    }

    @Override
    public void toCompleted(Order order) {
        throw new IllegalStateException("El pedido está cancelado");
    }

    @Override
    public void cancel(Order order) {
        throw new IllegalStateException("Ya está cancelado");
    }
}
