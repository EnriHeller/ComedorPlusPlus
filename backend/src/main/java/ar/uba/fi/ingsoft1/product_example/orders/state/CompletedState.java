package ar.uba.fi.ingsoft1.product_example.orders.state;

import ar.uba.fi.ingsoft1.product_example.orders.Order;
import ar.uba.fi.ingsoft1.product_example.orders.OrderStatus;
import ar.uba.fi.ingsoft1.product_example.common.exception.NotValidStateTransitionException;

public class CompletedState implements OrderState {
    @Override
    public void toProcessing(Order order) {
        throw new NotValidStateTransitionException("Un pedido COMPLETED no puede cambiar de estado");
    }

    @Override
    public void toReady(Order order) {
        throw new NotValidStateTransitionException("Un pedido COMPLETED no puede cambiar de estado");
    }

    @Override
    public void toCompleted(Order order) {
        throw new NotValidStateTransitionException("Ya está COMPLETED");
    }

    @Override
    public void cancel(Order order) {
        throw new NotValidStateTransitionException("Un pedido COMPLETED no puede ser cancelado");
    }

    @Override
    public OrderStatus getStatus() {
        return OrderStatus.COMPLETED;
    }
}
