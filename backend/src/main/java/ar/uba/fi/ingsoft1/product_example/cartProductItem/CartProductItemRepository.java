package ar.uba.fi.ingsoft1.product_example.cartProductItem;

import org.springframework.data.jpa.repository.JpaRepository;

public interface CartProductItemRepository extends JpaRepository<CartProductItem, Long> {
}
