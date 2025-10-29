package ar.uba.fi.ingsoft1.product_example.ComboProduct;

import ar.uba.fi.ingsoft1.product_example.ProductIngredient.ProductIngredient;
import ar.uba.fi.ingsoft1.product_example.ProductIngredient.ProductIngredientBatchCreateDTO;
import ar.uba.fi.ingsoft1.product_example.ProductIngredient.ProductIngredientDTO;
import ar.uba.fi.ingsoft1.product_example.ProductIngredient.ProductIngredientPK;
import ar.uba.fi.ingsoft1.product_example.combo.ComboRepository;
import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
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


    public List<ComboProductDTO> getComboProductsByComboId(Long comboId) {
        return comboProductRepository
                .findByCombo_Id(comboId)
                .stream()
                .map(ComboProductDTO::new)
                .toList();
    }

    public ComboProductDTO getComboProductByIds(Long comboId, Long productId) throws ItemNotFoundException {
        var id = new ComboProductPK(comboId, productId);

        var comboProduct = comboProductRepository.findById(id)
                .orElseThrow(() -> new ItemNotFoundException("ComboProduct", id));

        return new ComboProductDTO(comboProduct);
    }


    public ComboProductDTO updateComboProduct(Long comboId, Long productId, ComboProductUpdateDTO data) throws ItemNotFoundException {
        var id = new ComboProductPK(comboId, productId);

        var comboProduct = comboProductRepository.findById(id)
                .orElseThrow(() -> new ItemNotFoundException("ComboProduct", comboId));

        data.applyTo(comboProduct);

        return new ComboProductDTO(comboProductRepository.save(comboProduct));
    }


    public List<ComboProductDTO> getComboProductsByComboName(ComboProductSearchDTO filter) {
        return comboProductRepository.
                findByCombo_name(filter.name().get())
                .stream()
                .map(ComboProductDTO::new)
                .toList();

    }

    public void deleteComboProduct(Long comboId, Long productId) throws ItemNotFoundException {
        var id = new ComboProductPK(comboId, productId);

        if (!comboProductRepository.existsById(id)) {
            throw new ItemNotFoundException("ComboProduct", comboId);
        }

        comboProductRepository.deleteById(id);
    }

    @Transactional
    public List<ComboProductDTO> createBatch(ComboProductBatchCreateDTO data) {
        var combo = comboRepository.getReferenceById(data.comboId());

        var comboProducts = data.products().stream()
                .map(i -> new ComboProduct(
                        new ComboProductPK(data.comboId(), i.productId()),
                        combo,
                        productRepository.getReferenceById(i.productId()),
                        i.quantity()
                ))
                .toList();

        return comboProductRepository.saveAll(comboProducts)
                .stream()
                .map(ComboProductDTO::new)
                .toList();
    }

}