package ar.uba.fi.ingsoft1.product_example.payments;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;

public interface PaymentRepository extends JpaRepository<Payment, Long> {

    // Buscar por estado (útil para admin)
    List<Payment> findByStatus(PaymentStatus status);

    // Buscar el pago asociado a una orden específica
    Optional<Payment> findByOrderId(Long orderId);

    // Borrar pagos asociados a una orden
    @Modifying
    @Query("DELETE FROM Payment p WHERE p.order.id = :orderId")
    void deleteByOrderId(Long orderId);
}
