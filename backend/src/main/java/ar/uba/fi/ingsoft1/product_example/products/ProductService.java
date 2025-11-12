package ar.uba.fi.ingsoft1.product_example.products;

import ar.uba.fi.ingsoft1.product_example.tag.TagRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
@RequiredArgsConstructor
class ProductService {

    private final ProductRepository productRepository;
    private final TagRepository tagRepository;

    public List<ProductDTO> getProductsByFilter(ProductSearchDTO filter) {
        return productRepository.findAll().stream()
                .filter(p -> filter.minPrice() == null || p.getPrice() >= filter.minPrice())
                .filter(p -> filter.maxPrice() == null || p.getPrice() <= filter.maxPrice())
                .filter(p -> filter.name() == null || p.getName().toLowerCase().contains(filter.name().toLowerCase()))
                .map(ProductDTO::new).toList();
    }

    public Optional<ProductDTO> getProductById(long id) {
        return productRepository.findById(id).map(ProductDTO::new);
    }

    public ProductDTO createProduct(ProductCreateDTO data) {
        var product = data.asProduct();
        return new ProductDTO(productRepository.save(product));
    }

    public Optional<ProductDTO> updateProduct(Long id, ProductUpdateDTO update) {
        return productRepository.findById(id).map(update::applyTo).map(productRepository::save).map(ProductDTO::new);
    }

    public void deleteProduct(Long id) throws ItemNotFoundException {
        if (!productRepository.existsById(id)) {
            throw new ItemNotFoundException("Product not found", id);
        }
        productRepository.deleteById(id);
    }

    public Optional<ProductDTO> addTagProduct(Long productId, Long tagId) {
        return productRepository.findById(productId).flatMap(product ->
                tagRepository.findById(tagId).map(tag -> {
                    product.addTag(tag);
                    return new ProductDTO(productRepository.save(product));
                })
        );
    }

    public Optional<ProductDTO> removeTagProduct(Long productId, Long tagId) {
        return productRepository.findById(productId).flatMap(product ->
                tagRepository.findById(tagId).map(tag -> {
                    product.removeTag(tag);
                    return new ProductDTO(productRepository.save(product));
                })
        );
    }


}