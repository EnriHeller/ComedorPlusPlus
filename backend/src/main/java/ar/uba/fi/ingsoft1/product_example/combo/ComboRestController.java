package ar.uba.fi.ingsoft1.product_example.combo;

import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
import ar.uba.fi.ingsoft1.product_example.products.ProductDTO;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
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

    @GetMapping
    public List<ComboDTO> getCombos(@ModelAttribute ComboSearchDTO filter) {
        return comboService.getCombosByFilter(filter);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ComboDTO> getComboById(@PathVariable long id) {
        return comboService.getComboById(id).map(ResponseEntity::ok)
                .orElse(ResponseEntity.status(HttpStatus.NOT_FOUND).build());
    }
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ComboDTO createCombo(@Valid @RequestBody ComboCreateDTO data) {
        return comboService.createCombo(data);
    }
    @PatchMapping("/{id}")
    public Optional<ComboDTO> updateCombo(@PathVariable Long id, @Valid @RequestBody ComboUpdateDTO data) {
        return comboService.updateCombo(id, data);
    }
    @DeleteMapping("/{id}")
    public void deleteCombo(@PathVariable Long id) throws ItemNotFoundException {
        comboService.deleteCombo(id);
    }

    @PatchMapping("/{comboId}/tags/{tagId}")
    public Optional<ComboDTO> addTag(@PathVariable Long comboId, @PathVariable Long tagId) {
        return comboService.addTagCombo(comboId, tagId);
    }

    @DeleteMapping("/{comboId}/tags/{tagId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void removeTag(@PathVariable Long comboId, @PathVariable Long tagId) {
        comboService.removeTagCombo(comboId, tagId);
    }

}
