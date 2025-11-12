package ar.uba.fi.ingsoft1.product_example.combo;

import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
import ar.uba.fi.ingsoft1.product_example.tag.TagRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
@RequiredArgsConstructor
class ComboService {

    private final ComboRepository comboRepository;
    private final TagRepository tagRepository;


    public List<ComboDTO> getCombosByFilter(ComboSearchDTO filter) {
        return comboRepository.findAll().stream()
                .filter(c -> filter.minPrice() == null || c.getPrice() >= filter.minPrice())
                .filter(c -> filter.maxPrice() == null || c.getPrice() <= filter.maxPrice())
                .filter(c -> filter.name() == null || c.getName().toLowerCase().contains(filter.name().toLowerCase()))
                .map(ComboDTO::new).toList();
    }

    public Optional<ComboDTO> getComboById(Long id) {
        return comboRepository.findById(id).map(ComboDTO::new);
    }

    public ComboDTO createCombo(ComboCreateDTO data) {
        var combo = data.asCombo();
        return new ComboDTO(comboRepository.save(combo));
    }
    public Optional<ComboDTO> updateCombo(Long id, ComboUpdateDTO update) {
        return comboRepository.findById(id).map(update::applyTo).map(comboRepository::save).map(ComboDTO::new);
    }
    public void deleteCombo(Long id) throws ItemNotFoundException {
        if (!comboRepository.existsById(id)) {
            throw new ItemNotFoundException("Combo not found", id);
        }
        comboRepository.deleteById(id);
    }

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
