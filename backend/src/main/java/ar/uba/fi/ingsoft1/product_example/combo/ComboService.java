package ar.uba.fi.ingsoft1.product_example.combo;

import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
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

    public List<ComboDTO> getCombosByName(ComboSearchDTO filter) {
        return comboRepository
                .findByNameContaining(filter.name().orElse(""))
                .stream()
                .map(ComboDTO::new)
                .toList();
    }
    public Optional<ComboDTO> getComboById(Long id) {
        return comboRepository
                .findById(id)
                .map(ComboDTO::new);
    }

//    public List<ComboDTO> getCombosByPriceGreaterThan(Integer price) {
//        return comboRepository
//                .findByPriceGreaterThan(price)
//                .stream()
//                .map(ComboDTO::new)
//                .toList();
//    }
//    public List<ComboDTO> getCombosByPriceLessThan(Integer price) {
//        return comboRepository
//                .findByPriceLessThan(price)
//                .stream()
//                .map(ComboDTO::new)
//                .toList();
//    }
//    public  List<ComboDTO> getCombosByPriceBetween(Integer minPrice, Integer maxPrice) {
//        return comboRepository
//                .findByPriceBetween(minPrice, maxPrice)
//                .stream()
//                .map(ComboDTO::new)
//                .toList();
//    }
    public ComboDTO createCombo(ComboCreateDTO data) {
        var combo = data.asCombo();
        return new ComboDTO(comboRepository.save(combo));
    }
    public Optional<ComboDTO> updateCombo(Long id, ComboUpdateDTO update) {
        return comboRepository.findById(id)
                .map(update::applyTo)
                .map(comboRepository::save)
                .map(ComboDTO::new);
    }
    public void deleteCombo(Long id) throws ItemNotFoundException {
        if (!comboRepository.existsById(id)) {
            throw new ItemNotFoundException("Combo not found", id);
        }
        comboRepository.deleteById(id);
    }



}
