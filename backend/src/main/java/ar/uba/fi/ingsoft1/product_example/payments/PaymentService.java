package ar.uba.fi.ingsoft1.product_example.payments;

import ar.uba.fi.ingsoft1.product_example.orders.Order;
import ar.uba.fi.ingsoft1.product_example.orders.OrderRepository;
import ar.uba.fi.ingsoft1.product_example.orders.OrderStatus;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import ar.uba.fi.ingsoft1.product_example.payments.strategy.PaymentStrategy;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.context.ApplicationContext;

@Service
@RequiredArgsConstructor
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final OrderRepository orderRepository;
    private final ApplicationContext context;

    public PaymentDTO createPayment(PaymentCreateDTO dto) {
        // Buscar la orden asociada
        Order order = orderRepository.findById(dto.orderId())
                .orElseThrow(() -> new RuntimeException("Order not found"));

        // Crear pago
        Payment payment = new Payment(order, dto.studentId(), dto.amount());
        payment.setType(dto.type());

        // Obtener y ejecutar estrategia (cardPaymentStrategy, walletPaymentStrategy, etc.)
        String strategyBeanName = dto.type().name().toLowerCase() + "PaymentStrategy";
        PaymentStrategy strategy = (PaymentStrategy) context.getBean(strategyBeanName);
        strategy.processPayment(payment);

        // Si el pago fue aprobado y no es efectivo, actualizo estado de orden
        // Si es efectivo, la orden se actualiza cuando se confirma el pago manualmente
        if (payment.getStatus() == PaymentStatus.APPROVED && dto.type() != PaymentType.CASH) {
            order.setStatus(OrderStatus.PROCESSING);
            orderRepository.save(order);
        }

        // Si el pago fue rechazado y no es efectivo
        if (payment.getStatus() == PaymentStatus.REJECTED && dto.type() != PaymentType.CASH) {
            order.setStatus(OrderStatus.CANCELED);
            orderRepository.save(order);
        }

        paymentRepository.save(payment);
        return new PaymentDTO(payment);
    }

    public Optional<PaymentDTO> confirmPayment(Long id, boolean approved) {
        Optional<Payment> paymentOpt = paymentRepository.findById(id);
        if (paymentOpt.isEmpty()) return Optional.empty();

        Payment payment = paymentOpt.get();
        payment.setStatus(approved ? PaymentStatus.APPROVED : PaymentStatus.REJECTED);
        payment.setUpdatedAt(LocalDateTime.now());
        paymentRepository.save(payment);

        if (approved) {
            Order order = payment.getOrder();
            order.setStatus(OrderStatus.PROCESSING);
            orderRepository.save(order);
        }

        return Optional.of(new PaymentDTO(payment));
    }


    public Optional<PaymentDTO> getPaymentById(Long id) {
        return paymentRepository.findById(id).map(PaymentDTO::new);
    }


    public List<PaymentDTO> getAllPayments() {
        return paymentRepository.findAll().stream()
                .map(PaymentDTO::new)
                .toList();
    }
}