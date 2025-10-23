package ar.uba.fi.ingsoft1.product_example.products;

import ar.uba.fi.ingsoft1.product_example.brands.Brand;
import ar.uba.fi.ingsoft1.product_example.brands.BrandRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.List;
import java.util.Set;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;
import static org.mockito.ArgumentMatchers.any;

class ProductServiceTest {

    private ProductRepository productRepository;
    private BrandRepository brandRepository;
    private ProductService productService;

    private static final long ID = 1L;
    private static final String NAME = "Product Name";
    private static final String DESCRIPTION = "Product Description";
    private static final Brand BRAND = new Brand(1L, "Brand", List.of());

    @BeforeEach
    void setup() {
        productRepository = mock(ProductRepository.class);
        brandRepository = mock(BrandRepository.class);

        when(brandRepository.getReferenceById(BRAND.getId())).thenReturn(BRAND);
        when(productRepository.save(any(Product.class)))
                .thenReturn(new Product(ID, NAME, DESCRIPTION, BRAND, Set.of()));

        productService = new ProductService(productRepository, brandRepository);
    }

    @Test
    void createWritesToDatabase() {
        var newProduct = new ProductCreateDTO(NAME, DESCRIPTION, BRAND.getId());
        productService.createProduct(newProduct);
        verify(productRepository).save(any(Product.class));
    }

    @Test
    void createReturnsCreatedProduct() {
        var newProduct = new ProductCreateDTO(NAME, DESCRIPTION, BRAND.getId());
        var response = productService.createProduct(newProduct);
        assertEquals(new ProductDTO(ID, NAME, DESCRIPTION), response);
    }

    @Test
    void getProductByIdReturnsProductWhenExists() {
        var product = new Product(ID, NAME, DESCRIPTION, BRAND, Set.of());
        when(productRepository.findById(ID)).thenReturn(java.util.Optional.of(product));

        var result = productService.getProductById(ID);

        assertTrue(result.isPresent());
        assertEquals(NAME, result.get().name());
        assertEquals(DESCRIPTION, result.get().description());
    }

    @Test
    void getProductByIdReturnsEmptyWhenNotFound() {
        when(productRepository.findById(ID)).thenReturn(java.util.Optional.empty());

        var result = productService.getProductById(ID);

        assertTrue(result.isEmpty());
    }

    @Test
    void getProductsReturnsFilteredList() {
        var p1 = new Product(1L, "Pizza", "Rica", BRAND, Set.of());
        var p2 = new Product(2L, "Empanada", "De carne", BRAND, Set.of());

        when(productRepository.findByNameContaining("p")).thenReturn(List.of(p1, p2));

        var filter = new ProductSearchDTO(java.util.Optional.of("p"));
        var result = productService.getProducts(filter);

        assertEquals(2, result.size());
        assertEquals("Pizza", result.get(0).name());
        verify(productRepository).findByNameContaining("p");
    }

    @Test
    void updateProductChangesOnlyPresentFields() {
        var original = new Product(ID, NAME, DESCRIPTION, BRAND, Set.of());
        when(productRepository.findById(ID)).thenReturn(java.util.Optional.of(original));
        when(productRepository.save(any(Product.class)))
                .thenAnswer(invocation -> invocation.getArgument(0)); // devuelve el mismo producto actualizado

        var updateDTO = new ProductUpdateDTO(java.util.Optional.of("Nuevo nombre"), java.util.Optional.empty());
        var result = productService.updateProduct(ID, updateDTO);

        assertTrue(result.isPresent());
        assertEquals("Nuevo nombre", result.get().name());
        assertEquals(DESCRIPTION, result.get().description());
    }

    @Test
    void updateProductReturnsEmptyIfNotFound() {
        when(productRepository.findById(ID)).thenReturn(java.util.Optional.empty());

        var updateDTO = new ProductUpdateDTO(java.util.Optional.of("Nuevo"), java.util.Optional.empty());
        var result = productService.updateProduct(ID, updateDTO);

        assertTrue(result.isEmpty());
        verify(productRepository, never()).save(any());
    }

}
