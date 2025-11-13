package ar.uba.fi.ingsoft1.product_example.ingredients;

import java.util.List;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/ingredients")
@Validated
@RequiredArgsConstructor
@Tag(name = "Ingredients")
class IngredientRestController {

    private final IngredientService ingredientService;

    @GetMapping
    public List<IngredientDTO> getIngredients(IngredientSearchDTO filter) {
        return ingredientService.getIngredientsByName(filter);
    }

    @GetMapping("/{id}")
    public ResponseEntity<IngredientDTO> getIngredientById(@PathVariable long id) {
        return ingredientService.getIngredientById(id).map(ResponseEntity::ok)
                .orElse(ResponseEntity.status(HttpStatus.NOT_FOUND).build());
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public IngredientDTO createIngredient(@Valid @RequestBody IngredientCreateDTO data) {
        return ingredientService.createIngredient(data);
    }

    @PatchMapping("/{id}")
    public Optional<IngredientDTO> updateIngredient(@PathVariable Long id,
            @Valid @RequestBody IngredientUpdateDTO data) throws ItemNotFoundException {
        return ingredientService.updateIngredient(id, data);
    }

    @DeleteMapping("/{id}")
    public void deleteIngredient(@PathVariable Long id) throws ItemNotFoundException {
        ingredientService.deleteIngredient(id);
    }
}
