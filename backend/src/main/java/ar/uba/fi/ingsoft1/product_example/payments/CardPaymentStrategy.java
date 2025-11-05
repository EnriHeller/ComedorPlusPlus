package ar.uba.fi.ingsoft1.product_example.payments.strategy;

import ar.uba.fi.ingsoft1.product_example.payments.Payment;
import ar.uba.fi.ingsoft1.product_example.payments.PaymentStatus;
import org.springframework.stereotype.Component;
import org.springframework.beans.factory.annotation.Value;

@Component("cardPaymentStrategy")
public class CardPaymentStrategy implements PaymentStrategy {

    @Value("${CARD_PAYMENT_SUCCESS_RATE}")
    private double successRate;

    @Override
    public void processPayment(Payment payment) {
        // Simula una aprobacion o rechazo aleatorio
        boolean paymentApproved = Math.random() < successRate;
        payment.setStatus(paymentApproved ? PaymentStatus.APPROVED : PaymentStatus.REJECTED);
        payment.setUpdatedAt(java.time.LocalDateTime.now());
    }
}
