package ar.uba.fi.ingsoft1.product_example.combo;

import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.NonNull;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/combos")
@Validated
@RequiredArgsConstructor
@Tag(name = "Combos")
class ComboRestController {
    private final ComboService comboService;

    @GetMapping()
    public List<ComboDTO> getCombos(ComboSearchDTO filter) {
        return comboService.getCombosByName(filter);
    }
    //@GetMapping("/by-less-price/{price}")
//    public List<ComboDTO> getCombosLessPriceThan(@PathVariable Integer price) {
//        return comboService.getCombosByPriceLessThan(price);
//    }
//    @GetMapping("/by-greater-price/{price}")
//    public List<ComboDTO> getCombosGreaterPriceThan(@PathVariable Integer price) {
//        return comboService.getCombosByPriceGreaterThan(price);
//    }
//    @GetMapping("/by-between-price/{minPrice}/{maxPrice}")
//    public List<ComboDTO> getCombosBetweenPrice(@PathVariable Integer minPrice, @PathVariable Integer maxPrice) {
//        return comboService.getCombosByPriceBetween(minPrice, maxPrice);
//    }
    @GetMapping("/{id}")
    public ResponseEntity<ComboDTO> getProductById(@PathVariable long id) {
        return comboService.getComboById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.status(HttpStatus.NOT_FOUND).build());
    }
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ComboDTO createProduct(
            @Valid @RequestBody ComboCreateDTO data
    ) {
        return comboService.createCombo(data);
    }
    @PatchMapping("/{id}")
    public Optional<ComboDTO> updateProduct(
            @PathVariable Long id,
            @Valid @RequestBody ComboUpdateDTO data
    ) {
        return comboService.updateCombo(id, data);
    }
    @DeleteMapping("/{id}")
    public void deleteCombo(@PathVariable Long id) throws ItemNotFoundException {
        comboService.deleteCombo(id);
    }



}
