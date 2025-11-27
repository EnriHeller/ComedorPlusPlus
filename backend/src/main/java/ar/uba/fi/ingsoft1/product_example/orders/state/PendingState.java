package ar.uba.fi.ingsoft1.product_example.orders.state;

import ar.uba.fi.ingsoft1.product_example.orders.Order;
import ar.uba.fi.ingsoft1.product_example.orders.OrderStatus;
import ar.uba.fi.ingsoft1.product_example.common.exception.NotValidStateTransitionException;

public class PendingState implements OrderState {

    @Override
    public void toProcessing(Order order) {
        order.setStatus(OrderStatus.PROCESSING);
        order.setState(new ProcessingState());
    }

    @Override
    public void cancel(Order order) {
        order.setStatus(OrderStatus.CANCELED);
        order.setState(new CanceledState());
    }

    @Override
    public void toReady(Order order) {
        throw new NotValidStateTransitionException("No se puede pasar de PENDING a READY");
    }

    @Override
    public void toCompleted(Order order) {
        throw new NotValidStateTransitionException("No se puede pasar de PENDING a COMPLETED");
    }

    @Override
    public OrderStatus getStatus() {
        return OrderStatus.PENDING;
    }
}
