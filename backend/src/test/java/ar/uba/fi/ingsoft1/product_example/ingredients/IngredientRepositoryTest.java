package ar.uba.fi.ingsoft1.product_example.ingredients;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;

@DataJpaTest
class IngredientRepositoryTest {

    @Autowired
    private IngredientRepository ingredientRepository;

//    @Test
//    void findByNameContainingReturnsMatchingIngredients() {
//        var ing1 = ingredientRepository.save(new Ingredient("Tomate", 10));
//        var ing2 = ingredientRepository.save(new Ingredient("Queso", 5));
//        var result = ingredientRepository.findByNameContaining("ma");
//
//        assertEquals(List.of(ing1), result);
//    }
}
