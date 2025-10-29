package ar.uba.fi.ingsoft1.product_example.ComboProduct;

import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.NonNull;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/combos-products")
@Validated
@RequiredArgsConstructor
@Tag(name = "ComboProduct")
class ComboProductRestController {
    private final ComboProductService comboProductService;


    @GetMapping("/by-combo-name")
    public List<ComboProductDTO> getCombos(ComboProductSearchDTO filter) {
        return comboProductService.getComboProductsByComboName(filter);
    }

    @GetMapping("/by-combo/{comboId}")
    public List<ComboProductDTO> getComboProductsByComboId(@PathVariable Long comboId) {
        return comboProductService.getComboProductsByComboId(comboId);
    }

    @GetMapping("/{comboId}/{productId}")
    public ComboProductDTO getComboProductByIds(
            @PathVariable Long comboId,
            @PathVariable Long productId
    ) throws ItemNotFoundException {
        return comboProductService.getComboProductByIds(comboId, productId);
    }


    @PatchMapping("/{comboId}/{productId}")
    public ComboProductDTO updateComboProduct(
            @PathVariable Long comboId,
            @PathVariable Long productId,
            @RequestBody ComboProductUpdateDTO data
    ) throws ItemNotFoundException {
        return comboProductService.updateComboProduct(comboId, productId, data);
    }


    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ComboProductDTO createComboProduct(
            @NonNull @RequestBody ComboProductCreateDTO data
    ) {
        return comboProductService.createComboProduct(data);
    }

    @DeleteMapping("/{comboId}/{productId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteComboProduct(
            @PathVariable Long comboId,
            @PathVariable Long productId
    ) throws ItemNotFoundException {
        comboProductService.deleteComboProduct(comboId, productId);
    }

    @PostMapping("/batch")
    @ResponseStatus(HttpStatus.CREATED)
    public List<ComboProductDTO> createBatch(
            @NonNull @RequestBody ComboProductBatchCreateDTO data
    ) {
        return comboProductService.createBatch(data);
    }

}