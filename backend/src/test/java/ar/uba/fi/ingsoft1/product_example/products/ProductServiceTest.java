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
}
