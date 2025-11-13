package ar.uba.fi.ingsoft1.product_example.combo;

import java.util.List;
import java.util.Optional;

import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
import ar.uba.fi.ingsoft1.product_example.tag.TagRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import ar.uba.fi.ingsoft1.product_example.ComboProduct.ComboProductRepository;
import ar.uba.fi.ingsoft1.product_example.OrderCombo.OrderComboRepository;

import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor
class ComboService {

    private final ComboRepository comboRepository;
    private final TagRepository tagRepository;
    private final OrderComboRepository orderComboRepository;
    private final ComboProductRepository comboProductRepository;

    public List<ComboDTO> getCombosByFilter(ComboSearchDTO filter) {
        return comboRepository.findAll().stream()
                .filter(c -> filter.minPrice() == null || c.getPrice() >= filter.minPrice())
                .filter(c -> filter.maxPrice() == null || c.getPrice() <= filter.maxPrice())
                .filter(c -> filter.name() == null || c.getName().toLowerCase().contains(filter.name().toLowerCase()))
                .sorted((c1, c2) -> applySorting(c1, c2, filter.sort()))
                .map(ComboDTO::new).toList();
    }

    public Optional<ComboDTO> getComboById(Long id) {
        return comboRepository.findById(id).map(ComboDTO::new);
    }

    public ComboDTO createCombo(ComboCreateDTO data) {
        var combo = data.asCombo();
        return new ComboDTO(comboRepository.save(combo));
    }

    public Optional<ComboDTO> updateCombo(Long id, ComboUpdateDTO update) throws ItemNotFoundException {
        var combo = comboRepository.findById(id).orElseThrow(() -> new ItemNotFoundException("Combo not found", id));
        update.applyTo(combo);
        return Optional.of(new ComboDTO(comboRepository.save(combo)));
    }

    public void deleteCombo(Long id) throws ItemNotFoundException {
        if (!comboRepository.existsById(id)) {
            throw new ItemNotFoundException("Combo not found", id);
        }

        // Verificar si el combo tiene órdenes asociadas
        if (!orderComboRepository.findByCombo_Id(id).isEmpty()) {
            throw new IllegalStateException("No se puede eliminar el combo porque está en pedidos existentes");
        }

        // Borrar manualmente los productos del combo primero
        comboProductRepository.deleteByComboId(id);

        // Ahora borrar el combo
        comboRepository.deleteById(id);
    }

    private int applySorting(Combo c1, Combo c2, String sort) {
        if (sort == null) return 0;

        return switch (sort) {
            case "price_asc" -> Double.compare(c1.getPrice(), c2.getPrice());
            case "price_desc" -> Double.compare(c1.getPrice(), c2.getPrice());
            case "name_asc" -> c1.getName().compareToIgnoreCase(c2.getName());
            case "name_desc" -> c1.getName().compareToIgnoreCase(c2.getName());
            default -> 0;
        };
    
    public Optional<ComboDTO> addTagCombo(Long comboId, Long tagId) {
        return comboRepository.findById(comboId).flatMap(combo ->
                tagRepository.findById(tagId).map(tag -> {
                    combo.addTag(tag);
                    return new ComboDTO(comboRepository.save(combo));
                })
        );
    }

    public Optional<ComboDTO> removeTagCombo(Long comboId, Long tagId) {
        return comboRepository.findById(comboId).flatMap(combo ->
                tagRepository.findById(tagId).map(tag -> {
                    combo.removeTag(tag);
                    return new ComboDTO(comboRepository.save(combo));
                })
        );
    }

}
}
