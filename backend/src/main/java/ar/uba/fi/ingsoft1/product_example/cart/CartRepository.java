package ar.uba.fi.ingsoft1.product_example.cart;

import ar.uba.fi.ingsoft1.product_example.cartProductItem.CartProductItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface CartRepository extends JpaRepository<Cart, Long> {
    @Query("""
        SELECT c
        FROM Cart c
        WHERE (:userId IS NULL OR c.user.id = :userId)
    """)
    List<Cart> findAllByUserId(@Param("userId") Long userId);
}

