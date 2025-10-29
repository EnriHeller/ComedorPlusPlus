package ar.uba.fi.ingsoft1.product_example.payments;

import ar.uba.fi.ingsoft1.product_example.orders.Order;
import ar.uba.fi.ingsoft1.product_example.orders.OrderRepository;
import ar.uba.fi.ingsoft1.product_example.orders.OrderStatus;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final OrderRepository orderRepository;


    public PaymentDTO createPayment(PaymentCreateDTO dto) {
        // Buscar la orden asociada
        Order order = orderRepository.findById(dto.orderId())
                .orElseThrow(() -> new RuntimeException("Order not found"));

        // Crear el pago en estado pendiente
        Payment payment = new Payment(order, dto.studentId(), order.getPrice().doubleValue());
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
