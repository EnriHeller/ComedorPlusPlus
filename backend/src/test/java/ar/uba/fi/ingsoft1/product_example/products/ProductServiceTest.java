package ar.uba.fi.ingsoft1.product_example.products;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.List;
import java.util.Optional;
import java.util.Set;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;
import static org.mockito.ArgumentMatchers.any;

class ProductServiceTest {

    private ProductRepository productRepository;
    private ProductService productService;

    private static final long ID = 1L;
    private static final String NAME = "Product Name";
    private static final String DESCRIPTION = "Product Description";
    private static final int PRICE = 100;

    @BeforeEach
    void setup() {
        productRepository = mock(ProductRepository.class);

        when(productRepository.save(any(Product.class)))
                .thenReturn(new Product(ID, NAME, DESCRIPTION, PRICE, Set.of(), Set.of(), Set.of()));

        productService = new ProductService(productRepository);
    }

    @Test
    void createWritesToDatabase() {
        var newProduct = new ProductCreateDTO(NAME, DESCRIPTION, PRICE);
        productService.createProduct(newProduct);
        verify(productRepository).save(any(Product.class));
    }

    @Test
    void createReturnsCreatedProduct() {
        var newProduct = new ProductCreateDTO(NAME, DESCRIPTION, PRICE);
        var response = productService.createProduct(newProduct);
        assertEquals(new ProductDTO(ID, NAME, DESCRIPTION, PRICE), response);
    }

    @Test
    void getProductByIdReturnsProductWhenExists() {
        var product = new Product(ID, NAME, DESCRIPTION, PRICE, Set.of(), Set.of(), Set.of());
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
    void getProductsReturnsFilteredList() {
        var p1 = new Product(1L, "Pizza", "Rica", 200, Set.of(), Set.of(), Set.of());
        var p2 = new Product(2L, "Empanada", "De carne", 150, Set.of(), Set.of(), Set.of());

        when(productRepository.findByNameContaining("p")).thenReturn(List.of(p1, p2));

        var filter = new ProductSearchDTO(Optional.of("p"));
        var result = productService.getProducts(filter);

        assertEquals(2, result.size());
        assertEquals("Pizza", result.get(0).name());
        verify(productRepository).findByNameContaining("p");
    }

    @Test
    void updateProductChangesOnlyPresentFields() {
        var original = new Product(ID, NAME, DESCRIPTION, PRICE, Set.of(), Set.of(), Set.of());
        when(productRepository.findById(ID)).thenReturn(Optional.of(original));
        when(productRepository.save(any(Product.class))).thenAnswer(invocation -> invocation.getArgument(0)); // devuelve
                                                                                                              // el
                                                                                                              // mismo
                                                                                                              // producto
                                                                                                              // actualizado

        var updateDTO = new ProductUpdateDTO(Optional.of("Nuevo nombre"), Optional.empty(), Optional.of(120));
        var result = productService.updateProduct(ID, updateDTO);

        assertTrue(result.isPresent());
        assertEquals("Nuevo nombre", result.get().name());
        assertEquals(120, result.get().price());
    }

    @Test
    void updateProductReturnsEmptyIfNotFound() {
        when(productRepository.findById(ID)).thenReturn(Optional.empty());

        var updateDTO = new ProductUpdateDTO(Optional.of("Nuevo"), Optional.empty(), Optional.of(200));
        var result = productService.updateProduct(ID, updateDTO);

        assertTrue(result.isEmpty());
        verify(productRepository, never()).save(any());
    }
}
