package ar.uba.fi.ingsoft1.product_example.products;

import ar.uba.fi.ingsoft1.product_example.items.ItemSummaryDTO;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Long> {
    @Query("SELECT new ar.uba.fi.ingsoft1.product_example.items.ItemSummaryDTO(p.id) "
            + "FROM Product p JOIN p.tags t WHERE t.id = :tagId")
    List<ItemSummaryDTO> findByTags_Id(Long tagId);

    @Query("""
            SELECT DISTINCT product
            FROM Product product
            LEFT JOIN FETCH product.productIngredients productIngredient
            LEFT JOIN FETCH productIngredient.ingredient ingredient
            """)
    List<Product> findAllWithIngredients();
}
