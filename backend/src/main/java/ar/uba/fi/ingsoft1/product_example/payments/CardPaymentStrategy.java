package ar.uba.fi.ingsoft1.product_example.payments.strategy;

import ar.uba.fi.ingsoft1.product_example.payments.Payment;
import ar.uba.fi.ingsoft1.product_example.payments.PaymentStatus;
import org.springframework.stereotype.Component;

@Component("cardPaymentStrategy")
public class CardPaymentStrategy implements PaymentStrategy {

    @Override
    public void processPayment(Payment payment) {
        // Simula una aprobacion o rechazo aleatorio
        boolean paymentApproved = Math.random() > 0.2; // 80% chance de aprobacion
        payment.setStatus(paymentApproved ? PaymentStatus.APPROVED : PaymentStatus.REJECTED);
        payment.setUpdatedAt(java.time.LocalDateTime.now());
    }
}
