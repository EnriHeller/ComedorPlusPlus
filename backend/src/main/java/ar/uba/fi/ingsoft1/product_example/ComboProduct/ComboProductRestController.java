package ar.uba.fi.ingsoft1.product_example.ComboProduct;

import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.NonNull;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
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


    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ComboProductDTO createComboProduct(
            @NonNull @RequestBody ComboProductCreateDTO data
    ) {
        return comboProductService.createComboProduct(data);
    }


}