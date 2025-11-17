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
        order.setStatus(OrderStatus.PENDING);
        return new OrderDTO(orderRepository.save(order));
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

    public List<ReadyOrderDTO> getReadyOrders() {
        return orderRepository.findByStatus(OrderStatus.READY)
                .stream()
                .map(ReadyOrderDTO::new)
                .toList();
    }

}
