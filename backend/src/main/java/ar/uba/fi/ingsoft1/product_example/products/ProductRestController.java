package ar.uba.fi.ingsoft1.product_example.products;

import java.util.List;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/products")
@Validated
@RequiredArgsConstructor
@Tag(name = "Products")
class ProductRestController {
    private final ProductService productService;

    @GetMapping
    public List<ProductDTO> getProducts(ProductSearchDTO filter) {
        return productService.getProductsByFilter(filter);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ProductDTO> getProductById(@PathVariable long id) {
        return productService.getProductById(id).map(ResponseEntity::ok)
                .orElse(ResponseEntity.status(HttpStatus.NOT_FOUND).build());
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ProductDTO createProduct(@Valid @RequestBody ProductCreateDTO data) {
        return productService.createProduct(data);
    }

    @PatchMapping("/{id}")
    public Optional<ProductDTO> updateProduct(@PathVariable Long id, @Valid @RequestBody ProductUpdateDTO data)
            throws ItemNotFoundException {
        return productService.updateProduct(id, data);
    }

    @DeleteMapping("/{id}")
    public void deleteProduct(@PathVariable Long id) throws ItemNotFoundException {
        productService.deleteProduct(id);
    }

    @PatchMapping("/{productId}/tags/{tagId}")
    public Optional<ProductDTO> addTag(@PathVariable Long productId, @PathVariable Long tagId) {
        return productService.addTagProduct(productId, tagId);
    }

    @DeleteMapping("/{productId}/tags/{tagId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void removeTag(@PathVariable Long productId, @PathVariable Long tagId) {
        productService.removeTagProduct(productId, tagId);
    }
}
