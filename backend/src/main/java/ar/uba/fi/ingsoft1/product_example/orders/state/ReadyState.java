package ar.uba.fi.ingsoft1.product_example.orders.state;

import ar.uba.fi.ingsoft1.product_example.orders.Order;
import ar.uba.fi.ingsoft1.product_example.orders.OrderStatus;
import ar.uba.fi.ingsoft1.product_example.common.exception.NotValidStateTransitionException;

public class ReadyState implements OrderState {

    @Override
    public void toCompleted(Order order) {
        order.setStatus(OrderStatus.COMPLETED);
        order.setState(new CompletedState());
    }

    @Override
    public void toProcessing(Order order) {
        throw new NotValidStateTransitionException("No se puede volver de READY a PROCESSING");
    }

    @Override
    public void toReady(Order order) {
        throw new NotValidStateTransitionException("Ya está READY");
    }

    @Override
    public void cancel(Order order) {
        throw new NotValidStateTransitionException("No se puede cancelar un pedido READY");
    }

    @Override
    public OrderStatus getStatus() {
        return OrderStatus.READY;
    }
}
