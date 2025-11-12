package ar.uba.fi.ingsoft1.product_example.ingredients;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.util.List;
import java.util.Optional;
import java.util.Set;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;

class IngredientServiceTest {

    private IngredientRepository ingredientRepository;
    private IngredientService ingredientService;

    @BeforeEach
    void setup() {
        ingredientRepository = mock(IngredientRepository.class);
        ingredientService = new IngredientService(ingredientRepository);
    }

    @Test
    void createIngredientWritesToDatabaseAndReturnsDTO() {
        var ingredient = new Ingredient(1L, "Tomate", 10, Set.of());
        when(ingredientRepository.save(any(Ingredient.class))).thenReturn(ingredient);

        var dto = ingredientService.createIngredient(new IngredientCreateDTO("Tomate", 10));

        verify(ingredientRepository).save(any(Ingredient.class));
        assertEquals("Tomate", dto.name());
        assertEquals(10, dto.quantity());
    }

    @Test
    void getIngredientByIdReturnsExistingIngredient() {
        var ingredient = new Ingredient(1L, "Queso", 5, Set.of());
        when(ingredientRepository.findById(1L)).thenReturn(Optional.of(ingredient));

        var result = ingredientService.getIngredientById(1L);

        assertTrue(result.isPresent());
        assertEquals("Queso", result.get().name());
    }

    @Test
    void getIngredientByIdReturnsEmptyIfNotFound() {
        when(ingredientRepository.findById(1L)).thenReturn(Optional.empty());
        assertTrue(ingredientService.getIngredientById(1L).isEmpty());
    }

    @Test
    void updateIngredientChangesValues() throws ItemNotFoundException {
        var ingredient = new Ingredient(1L, "Pan", 2, Set.of());
        when(ingredientRepository.findById(1L)).thenReturn(Optional.of(ingredient));
        when(ingredientRepository.save(any(Ingredient.class))).thenReturn(ingredient);

        var update = new IngredientUpdateDTO(Optional.of("Pan lactal"), Optional.of(3));
        var result = ingredientService.updateIngredient(1L, update);

        assertTrue(result.isPresent());
        assertEquals("Pan lactal", result.get().name());
        assertEquals(3, result.get().quantity());
    }

    @Test
    void deleteIngredientDeletesIfExists() throws Exception {
        when(ingredientRepository.existsById(1L)).thenReturn(true);
        ingredientService.deleteIngredient(1L);
        verify(ingredientRepository).deleteById(1L);
    }

    @Test
    void deleteIngredientThrowsIfNotFound() {
        when(ingredientRepository.existsById(1L)).thenReturn(false);
        assertThrows(ItemNotFoundException.class, () -> ingredientService.deleteIngredient(1L));
    }

    @Test
    void getIngredientsByNameReturnsFilteredResults() {
        var ing1 = new Ingredient(1L, "Tomate", 10, Set.of());
        var ing2 = new Ingredient(2L, "Queso", 5, Set.of());
        when(ingredientRepository.findByNameContaining("Tom")).thenReturn(List.of(ing1));

        var result = ingredientService.getIngredientsByName(new IngredientSearchDTO(Optional.of("Tom")));

        assertEquals(1, result.size());
        assertEquals("Tomate", result.get(0).name());
    }

}
