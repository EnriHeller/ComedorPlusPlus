package ar.uba.fi.ingsoft1.product_example.orders;

import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
@RequiredArgsConstructor
class OrderService {

    private final OrderRepository orderRepository;

    public List<OrderDTO> getOrdersByName(OrderSearchDTO filter) {
        return orderRepository.findByNameContaining(filter.name().orElse("")).stream().map(OrderDTO::new).toList();
    }

    public Optional<OrderDTO> getOrderById(Long id) {
        return orderRepository.findById(id).map(OrderDTO::new);
    }

    public OrderDTO createOrder(OrderCreateDTO dto) {
        Order order = dto.asOrder();

        // Si es un pago en efectivo, el empleado debe revisar y aprobar el pedido manualmente
        // despues del pago.
        // Si es con tarjeta o wallet, se procesa automáticamente.
        switch (dto.paymentMethod()) {
            case CASH -> order.setStatus(OrderStatus.PENDING);
            case CARD, WALLET -> order.setStatus(OrderStatus.PROCESSING);
        }

        orderRepository.save(order);
        return new OrderDTO(order);
    }


    public Optional<OrderDTO> updateOrder(Long id, OrderUpdateDTO update) throws ItemNotFoundException {
        if (!orderRepository.existsById(id)) {
            throw new ItemNotFoundException("Order not found", id);
        }
        return orderRepository.findById(id).map(update::applyTo).map(orderRepository::save).map(OrderDTO::new);
    }

    public void deleteOrder(Long id) throws ItemNotFoundException {
        if (!orderRepository.existsById(id)) {
            throw new ItemNotFoundException("Order not found", id);
        }
        orderRepository.deleteById(id);
    }
}
