package ar.uba.fi.ingsoft1.product_example.payments;

import org.springframework.stereotype.Component;

@Component("cashPaymentStrategy")
public class CashPaymentStrategy implements PaymentStrategy {

    @Override
    public void processPayment(Payment payment) {
        payment.setStatus(PaymentStatus.PENDING);
        payment.setUpdatedAt(java.time.LocalDateTime.now());
    }
}
