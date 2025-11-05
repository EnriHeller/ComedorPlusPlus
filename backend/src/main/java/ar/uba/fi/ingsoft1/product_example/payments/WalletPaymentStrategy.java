package ar.uba.fi.ingsoft1.product_example.payments.strategy;

import ar.uba.fi.ingsoft1.product_example.payments.Payment;
import ar.uba.fi.ingsoft1.product_example.payments.PaymentStatus;
import org.springframework.stereotype.Component;

@Component("walletPaymentStrategy")
public class WalletPaymentStrategy implements PaymentStrategy {

    @Override
    public void processPayment(Payment payment) {
        // Simula una aprobacion o rechazo aleatorio
        boolean approved = Math.random() > 0.1; // 90% de exito
        payment.setStatus(approved ? PaymentStatus.APPROVED : PaymentStatus.REJECTED);
        payment.setUpdatedAt(java.time.LocalDateTime.now());
    }
}
