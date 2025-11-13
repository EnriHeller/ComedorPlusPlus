package ar.uba.fi.ingsoft1.product_example.promotions;

import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
import ar.uba.fi.ingsoft1.product_example.products.ProductCreateDTO;
import ar.uba.fi.ingsoft1.product_example.products.ProductDTO;
import ar.uba.fi.ingsoft1.product_example.products.ProductUpdateDTO;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/promotions")
@Validated
@RequiredArgsConstructor
@Tag(name = "Promotions")
public class PromotionRestController {

    private final PromotionService promosService;

    @GetMapping
    public List<PromotionDTO> getPromotions() {
        return promosService.getPromotions();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public PromotionDTO createProduct(@Valid @RequestBody PromotionCreateDTO data) {
        return promosService.create(data);
    }

    @PatchMapping("/{id}")
    public Optional<PromotionDTO> updateProduct(@PathVariable Long id, @Valid @RequestBody PromotionUpdateDTO data)
            throws ItemNotFoundException {
        return promosService.updatePromotion(id, data);
    }

    @DeleteMapping("/{id}")
    public void deleteProduct(@PathVariable Long id) throws ItemNotFoundException {
        promosService.deletePromotion(id);
    }
}
