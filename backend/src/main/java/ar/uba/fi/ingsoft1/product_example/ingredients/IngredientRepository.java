package ar.uba.fi.ingsoft1.product_example.ingredients;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface IngredientRepository extends JpaRepository<Ingredient, Long> {
    Optional<Ingredient> findById(Long id);
    List<Ingredient> findByNameContaining(String namePart);
    List<Ingredient> findByPriceGreaterThan(Integer price);
    List<Ingredient> findByPriceLessThan(Integer price);
    List<Ingredient> findByPriceBetween(Integer minPrice, Integer maxPrice);
}
