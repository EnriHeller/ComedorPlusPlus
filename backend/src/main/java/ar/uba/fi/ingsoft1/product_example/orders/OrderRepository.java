package ar.uba.fi.ingsoft1.product_example.orders;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface OrderRepository extends JpaRepository<Order, Long> {
    Optional<Order> findById(Long id);
    List<Order> findByNameContaining(String namePart);
    List<Order> findByStatus(OrderStatus status);
}
