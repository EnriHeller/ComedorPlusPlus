package ar.uba.fi.ingsoft1.product_example.ingredients;

import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
@RequiredArgsConstructor
class IngredientService {

    private final IngredientRepository ingredientRepository;

    public List<IngredientDTO> getIngredientsByName(IngredientSearchDTO filter) {
        return ingredientRepository
                .findByNameContaining(filter.name().orElse(""))
                .stream()
                .map(IngredientDTO::new)
                .toList();
    }

    public Optional<IngredientDTO> getIngredientById(Long id) {
        return ingredientRepository
                .findById(id)
                .map(IngredientDTO::new);
    }

    public List<IngredientDTO> getIngredientsByPriceGreaterThan(Integer price) {
        return ingredientRepository
                .findByPriceGreaterThan(price)
                .stream()
                .map(IngredientDTO::new)
                .toList();
    }

    public List<IngredientDTO> getIngredientsByPriceLessThan(Integer price) {
        return ingredientRepository
                .findByPriceLessThan(price)
                .stream()
                .map(IngredientDTO::new)
                .toList();
    }

    public List<IngredientDTO> getIngredientsByPriceBetween(Integer minPrice, Integer maxPrice) {
        return ingredientRepository
                .findByPriceBetween(minPrice, maxPrice)
                .stream()
                .map(IngredientDTO::new)
                .toList();
    }

    public IngredientDTO createIngredient(IngredientCreateDTO data) {
        var ingredient = data.asIngredient();
        return new IngredientDTO(ingredientRepository.save(ingredient));
    }

    public Optional<IngredientDTO> updateIngredient(Long id, IngredientUpdateDTO update) {
        return ingredientRepository.findById(id)
                .map(update::applyTo)
                .map(ingredientRepository::save)
                .map(IngredientDTO::new);
    }

    public void deleteIngredient(Long id) throws ItemNotFoundException {
        if (!ingredientRepository.existsById(id)) {
            throw new ItemNotFoundException("Ingredient not found", id);
        }
        ingredientRepository.deleteById(id);
    }
}
