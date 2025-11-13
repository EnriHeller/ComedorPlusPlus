package ar.uba.fi.ingsoft1.product_example.products;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.util.Optional;

import ar.uba.fi.ingsoft1.product_example.tag.TagRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import ar.uba.fi.ingsoft1.product_example.ProductIngredient.ProductIngredientRepository;
import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;

class ProductServiceTest {

    private ProductRepository productRepository;
    private ProductIngredientRepository productIngredientRepository;
    private TagRepository tagRepository;
    private ProductService productService;

    private static final long ID = 1L;
    private static final String NAME = "Product Name";
    private static final String DESCRIPTION = "Product Description";
    private static final double PRICE = 100.0;

    @BeforeEach
    void setup() {
        productRepository = mock(ProductRepository.class);
        productIngredientRepository = mock(ProductIngredientRepository.class);

        var savedProduct = new Product(NAME, 10, "", DESCRIPTION, PRICE, ProductType.PREPARED, "");
        savedProduct.setId(ID);
        when(productRepository.save(any(Product.class))).thenReturn(savedProduct);

        productService = new ProductService(productRepository, tagRepository, productIngredientRepository);
    }

    @Test
    void createWritesToDatabase() {
        var newProduct = new ProductCreateDTO(NAME, 10, "", DESCRIPTION, PRICE, ProductType.PREPARED, "");
        productService.createProduct(newProduct);
        verify(productRepository).save(any(Product.class));
    }

    @Test
    void createReturnsCreatedProduct() {
        var newProduct = new ProductCreateDTO(NAME, 10, "", DESCRIPTION, PRICE, ProductType.PREPARED, "");
        var response = productService.createProduct(newProduct);
        assertEquals(new ProductDTO(ID, NAME, 10, "", DESCRIPTION, PRICE, ProductType.PREPARED, ""), response);
    }

    @Test
    void getProductByIdReturnsProductWhenExists() {
        var product = new Product(NAME, 10, "", DESCRIPTION, PRICE, ProductType.PREPARED, "");
        product.setId(ID);
        when(productRepository.findById(ID)).thenReturn(Optional.of(product));

        var result = productService.getProductById(ID);

        assertTrue(result.isPresent());
        assertEquals(NAME, result.get().name());
        assertEquals(DESCRIPTION, result.get().description());
        assertEquals(PRICE, result.get().price());
    }

    @Test
    void getProductByIdReturnsEmptyWhenNotFound() {
        when(productRepository.findById(ID)).thenReturn(Optional.empty());

        var result = productService.getProductById(ID);

        assertTrue(result.isEmpty());
    }

    @Test
    void updateProductChangesOnlyPresentFields() throws ItemNotFoundException {
        var original = new Product(NAME, 10, "", DESCRIPTION, PRICE, ProductType.PREPARED, "");
        original.setId(ID);
        when(productRepository.findById(ID)).thenReturn(Optional.of(original));
        when(productRepository.save(any(Product.class))).thenAnswer(invocation -> {
            Product saved = invocation.getArgument(0);
            if (saved.getId() == null) {
                saved.setId(ID);
            }
            return saved;
        });

        var updateDTO = new ProductUpdateDTO(Optional.of("Nuevo nombre"), Optional.empty(), Optional.empty(),
                Optional.empty(), Optional.of(120.0), Optional.empty(), Optional.empty());
        var result = productService.updateProduct(ID, updateDTO);

        assertTrue(result.isPresent());
        assertEquals("Nuevo nombre", result.get().name());
        assertEquals(120, result.get().price());
    }

    @Test
    void updateProductReturnsEmptyIfNotFound() {
        when(productRepository.findById(ID)).thenReturn(Optional.empty());

        var updateDTO = new ProductUpdateDTO(Optional.of("Nuevo"), Optional.empty(), Optional.empty(), Optional.empty(),
                Optional.of(200.0), Optional.empty(), Optional.empty());
        
        var exception = assertThrows(ItemNotFoundException.class, () -> {
            productService.updateProduct(ID, updateDTO);
        });
        
        assertTrue(exception.getMessage().contains("Product not found"));
        verify(productRepository, never()).save(any());
    }
}
