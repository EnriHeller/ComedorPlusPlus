package ar.uba.fi.ingsoft1.product_example.ProductIngredient;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.transaction.annotation.Transactional;

public interface ProductIngredientRepository extends JpaRepository<ProductIngredient, ProductIngredientPK> {
    List<ProductIngredient> findByProduct_Id(Long productId);

    List<ProductIngredient> findByIngredient_Id(Long ingredientId);

    List<ProductIngredient> findByProduct_IdAndIngredient_Id(Long productId, Long ingredientId);

    @Transactional
    @Modifying
    @Query("DELETE FROM ProductIngredient pi WHERE pi.product.id = :productId")
    void deleteByProductId(Long productId);
}
