package ar.uba.fi.ingsoft1.product_example.ProductIngredient;


import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
import ar.uba.fi.ingsoft1.product_example.products.ProductRepository;
import ar.uba.fi.ingsoft1.product_example.ingredients.IngredientRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
@RequiredArgsConstructor
public class ProductIngredientService {

    private final ProductIngredientRepository productIngredientRepository;
    private final ProductRepository productRepository;
    private final IngredientRepository ingredientRepository;

    public ProductIngredientDTO create(ProductIngredientCreateDTO data) {
        var productIngredient = data.asProductIngredient(
                productRepository::getReferenceById,
                ingredientRepository::getReferenceById
        );
        return new ProductIngredientDTO(productIngredientRepository.save(productIngredient));
    }

    public List<ProductIngredientDTO> getByProductId(Long productId) {
        return productIngredientRepository.findByProduct_Id(productId)
                .stream()
                .map(ProductIngredientDTO::new)
                .toList();
    }

    public List<ProductIngredientDTO> getByIngredientId(Long ingredientId) {
        return productIngredientRepository.findByIngredient_Id(ingredientId)
                .stream()
                .map(ProductIngredientDTO::new)
                .toList();
    }

    public ProductIngredientDTO getByIds(Long productId, Long ingredientId) throws ItemNotFoundException {
        var id = new ProductIngredientPK(productId, ingredientId);
        var pi = productIngredientRepository.findById(id)
                .orElseThrow(() -> new ItemNotFoundException("ProductIngredient", id));
        return new ProductIngredientDTO(pi);
    }

    public ProductIngredientDTO update(Long productId, Long ingredientId, ProductIngredientUpdateDTO data) throws ItemNotFoundException {
        var id = new ProductIngredientPK(productId, ingredientId);
        var pi = productIngredientRepository.findById(id)
                .orElseThrow(() -> new ItemNotFoundException("ProductIngredient", id));

        data.applyTo(pi);
        return new ProductIngredientDTO(productIngredientRepository.save(pi));
    }

    public void delete(Long productId, Long ingredientId) throws ItemNotFoundException {
        var id = new ProductIngredientPK(productId, ingredientId);

        if (!productIngredientRepository.existsById(id)) {
            throw new ItemNotFoundException("ProductIngredient", id);
        }

        productIngredientRepository.deleteById(id);
    }

    @Transactional
    public List<ProductIngredientDTO> createBatch(ProductIngredientBatchCreateDTO data) {
        var product = productRepository.getReferenceById(data.productId());

        var productIngredients = data.ingredients().stream()
                .map(i -> new ProductIngredient(
                        new ProductIngredientPK(data.productId(), i.ingredientId()),
                        product,
                        ingredientRepository.getReferenceById(i.ingredientId()),
                        i.quantity()
                ))
                .toList();

        return productIngredientRepository.saveAll(productIngredients)
                .stream()
                .map(ProductIngredientDTO::new)
                .toList();
    }
}
