package ar.uba.fi.ingsoft1.product_example.ProductIngredient;

import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.NonNull;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/products-ingredients")
@Validated
@RequiredArgsConstructor
@Tag(name = "ProductIngredient")
public class ProductIngredientRestController {

    private final ProductIngredientService productIngredientService;

    @GetMapping("/by-product/{productId}")
    public List<ProductIngredientDTO> getByProductId(@PathVariable Long productId) {
        return productIngredientService.getByProductId(productId);
    }

    @GetMapping("/by-ingredient/{ingredientId}")
    public List<ProductIngredientDTO> getByIngredientId(@PathVariable Long ingredientId) {
        return productIngredientService.getByIngredientId(ingredientId);
    }

    @GetMapping("/{productId}/{ingredientId}")
    public ProductIngredientDTO getByIds(
            @PathVariable Long productId,
            @PathVariable Long ingredientId
    ) throws ItemNotFoundException {
        return productIngredientService.getByIds(productId, ingredientId);
    }

    @PatchMapping("/{productId}/{ingredientId}")
    public ProductIngredientDTO update(
            @PathVariable Long productId,
            @PathVariable Long ingredientId,
            @RequestBody ProductIngredientUpdateDTO data
    ) throws ItemNotFoundException {
        return productIngredientService.update(productId, ingredientId, data);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ProductIngredientDTO create(
            @NonNull @RequestBody ProductIngredientCreateDTO data
    ) {
        return productIngredientService.create(data);
    }

    @DeleteMapping("/{productId}/{ingredientId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(
            @PathVariable Long productId,
            @PathVariable Long ingredientId
    ) throws ItemNotFoundException {
        productIngredientService.delete(productId, ingredientId);
    }

    @PostMapping("/batch")
    @ResponseStatus(HttpStatus.CREATED)
    public List<ProductIngredientDTO> createBatch(
            @NonNull @RequestBody ProductIngredientBatchCreateDTO data
    ) {
        return productIngredientService.createBatch(data);
    }
}
