package ar.uba.fi.ingsoft1.product_example.cartComboItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface CartComboItemRepository extends JpaRepository<CartComboItem, Long> {
    Optional<CartComboItem> findByCartIdAndComboId(Long cartId, Long comboId);
    boolean existsByCartIdAndComboId(Long cartId, Long comboId);
}
