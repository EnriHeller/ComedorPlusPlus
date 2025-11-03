package ar.uba.fi.ingsoft1.product_example.payments.strategy;

import ar.uba.fi.ingsoft1.product_example.payments.Payment;
import ar.uba.fi.ingsoft1.product_example.payments.PaymentStatus;
import org.springframework.stereotype.Component;

@Component("cashPaymentStrategy")
public class CashPaymentStrategy implements PaymentStrategy {

    @Override
    public void processPayment(Payment payment) {
        // En efectivo se aprueba directamente
        // Se podria hacer que se requiera una confirmacion del cajero
        payment.setStatus(PaymentStatus.APPROVED);
    }
}
