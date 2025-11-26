package ar.uba.fi.ingsoft1.product_example.orders;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import ar.uba.fi.ingsoft1.product_example.OrderCombo.OrderComboRepository;
import ar.uba.fi.ingsoft1.product_example.OrderProduct.OrderProductRepository;
import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
import ar.uba.fi.ingsoft1.product_example.payments.PaymentRepository;
import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor
class OrderService {

    private final OrderRepository orderRepository;
    private final OrderProductRepository orderProductRepository;
    private final OrderComboRepository orderComboRepository;
    private final PaymentRepository paymentRepository;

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

        // Borrar primero los pagos asociados (si existen)
        paymentRepository.deleteByOrderId(id);

        // Borrar los OrderProduct y OrderCombo asociados
        orderProductRepository.deleteByOrderId(id);
        orderComboRepository.deleteByOrderId(id);

        // Ahora borrar el pedido
        orderRepository.deleteById(id);
    }

    public List<ReadyOrderDTO> getReadyOrders(Long userId) {
        List<Order> orders = orderRepository.findByStatus(OrderStatus.READY);

        // Si userId es null, devolver todos los pedidos listos
        if (userId == null) {
            return orders.stream()
                    .map(ReadyOrderDTO::new)
                    .toList();
        }

        // Si userId está presente, filtrar por usuario
        return orders.stream()
                .filter(order -> order.getUserId().equals(userId))
                .map(ReadyOrderDTO::new)
                .toList();
    }

    // -----------------------
    // Service de States
    // -----------------------

    public OrderDTO payOrder(Long id) throws ItemNotFoundException {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new ItemNotFoundException("Order not found", id));

        // PENDING -> PROCESSING
        order.pagar();

        return new OrderDTO(orderRepository.save(order));
    }

    public OrderDTO cancelOrder(Long id) throws ItemNotFoundException {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new ItemNotFoundException("Order not found", id));

        // PENDING -> CANCELED
        order.cancelar();

        return new OrderDTO(orderRepository.save(order));
    }

    public OrderDTO markOrderReady(Long id) throws ItemNotFoundException {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new ItemNotFoundException("Order not found", id));

        // PROCESSING -> READY
        order.marcarListo();

        return new OrderDTO(orderRepository.save(order));
    }

    public OrderDTO completeOrder(Long id) throws ItemNotFoundException {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new ItemNotFoundException("Order not found", id));

        // READY -> COMPLETED
        order.completar();

        return new OrderDTO(orderRepository.save(order));
    }

}
