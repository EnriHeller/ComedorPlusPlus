package ar.uba.fi.ingsoft1.product_example.ComboProduct;

import ar.uba.fi.ingsoft1.product_example.combo.ComboRepository;
import ar.uba.fi.ingsoft1.product_example.products.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
@RequiredArgsConstructor
class ComboProductService {
    private final ComboProductRepository comboProductRepository;
    private final ProductRepository productRepository;
    private final ComboRepository comboRepository;

    public ComboProductDTO createComboProduct(ComboProductCreateDTO data) {
        var product = data.asComboProduct(comboRepository::getReferenceById, productRepository::getReferenceById);
        return new ComboProductDTO(comboProductRepository.save(product));
    }
    public List<ComboProductDTO> getComboProductsByComboName(ComboProductSearchDTO filter) {
        return comboProductRepository.
                findByCombo_name(filter.name().get())
                .stream()
                .map(ComboProductDTO::new)
                .toList();

    }

}