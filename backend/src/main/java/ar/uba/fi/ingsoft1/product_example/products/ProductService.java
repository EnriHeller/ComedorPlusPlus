package ar.uba.fi.ingsoft1.product_example.products;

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

    public List<ProductDTO> getProducts(ProductSearchDTO filter) {
        return productRepository
                .findByNameContaining(filter.name().orElse(""))
                .stream()
                .map(ProductDTO::new)
                .toList();
    }

    public Optional<ProductDTO> getProductById(long id) {
        return productRepository.findById(id).map(ProductDTO::new);
    }

    public List<ProductDTO> getProductsByPriceGreaterThan(Integer price) {
        return productRepository
                .findByPriceGreaterThan(price)
                .stream()
                .map(ProductDTO::new)
                .toList();
    }
    public List<ProductDTO> getProductsByPriceLessThan(Integer price) {
        return productRepository
                .findByPriceLessThan(price)
                .stream()
                .map(ProductDTO::new)
                .toList();
    }
    public  List<ProductDTO> getProductsByPriceBetween(Integer minPrice, Integer maxPrice) {
        return productRepository
                .findByPriceBetween(minPrice, maxPrice)
                .stream()
                .map(ProductDTO::new)
                .toList();
    }
    public ProductDTO createProduct(ProductCreateDTO data) {
        var product = data.asProduct();
        return new ProductDTO(productRepository.save(product));
    }

    public Optional<ProductDTO> updateProduct(Long id, ProductUpdateDTO update) {
        return productRepository.findById(id)
                .map(update::applyTo)
                .map(productRepository::save)
                .map(ProductDTO::new);
    }

    public void deleteProduct(Long id) throws ItemNotFoundException {
        if (!productRepository.existsById(id)) {
            throw new ItemNotFoundException("Product not found", id);
        }
        productRepository.deleteById(id);
    }

}
