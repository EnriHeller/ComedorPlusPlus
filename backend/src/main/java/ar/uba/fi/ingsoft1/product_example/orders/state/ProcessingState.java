package ar.uba.fi.ingsoft1.product_example.orders.state;

import ar.uba.fi.ingsoft1.product_example.orders.Order;
import ar.uba.fi.ingsoft1.product_example.orders.OrderStatus;
import ar.uba.fi.ingsoft1.product_example.common.exception.NotValidStateTransitionException;

public class ProcessingState implements OrderState {

    @Override
    public void toReady(Order order) {
        order.setStatus(OrderStatus.READY);
        order.setState(new ReadyState());
    }

    @Override
    public void toProcessing(Order order) {
        throw new NotValidStateTransitionException("Ya está en PROCESSING");
    }

    @Override
    public void toCompleted(Order order) {
        throw new NotValidStateTransitionException("No se puede pasar de PROCESSING a COMPLETED");
    }

    @Override
    public void cancel(Order order) {
        throw new NotValidStateTransitionException("No se puede cancelar un pedido en PROCESSING");
    }

    @Override
    public OrderStatus getStatus() {
        return OrderStatus.PROCESSING;
    }
}
