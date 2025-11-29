package ar.uba.fi.ingsoft1.product_example.combo;

import ar.uba.fi.ingsoft1.product_example.items.ItemSummaryDTO;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface ComboRepository extends JpaRepository<Combo, Long> {

    @Query("SELECT new ar.uba.fi.ingsoft1.product_example.items.ItemSummaryDTO(c.id) "
            + "FROM Combo c JOIN c.tags t WHERE t.id = :tagId")
    List<ItemSummaryDTO> findByTags_Id(Long tagId);

    @Query("""
                SELECT DISTINCT combo
                FROM Combo combo
                LEFT JOIN FETCH combo.comboProducts comboProduct
                LEFT JOIN FETCH comboProduct.product product
                LEFT JOIN FETCH product.productIngredients productIngredient
                LEFT JOIN FETCH productIngredient.ingredient ingredient
            """)
    List<Combo> findAllWithProducts();
}
