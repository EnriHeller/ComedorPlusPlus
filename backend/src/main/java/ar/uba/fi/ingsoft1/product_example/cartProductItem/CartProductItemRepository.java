package ar.uba.fi.ingsoft1.product_example.cartProductItem;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface CartProductItemRepository extends JpaRepository<CartProductItem, Long> {
    Optional<CartProductItem> findByCartIdAndProductId(Long cartId, Long productId);
    boolean existsByCartIdAndProductId(Long cartId, Long productId);
}
