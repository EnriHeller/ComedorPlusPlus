package ar.uba.fi.ingsoft1.product_example.products;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.util.List;
import java.util.Optional;

import ar.uba.fi.ingsoft1.product_example.tag.Tag;
import ar.uba.fi.ingsoft1.product_example.tag.TagRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import ar.uba.fi.ingsoft1.product_example.ProductIngredient.ProductIngredientRepository;
import ar.uba.fi.ingsoft1.product_example.combo.Combo;
import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
import ar.uba.fi.ingsoft1.product_example.items.ItemDTO;
import ar.uba.fi.ingsoft1.product_example.promotions.model.ItemType;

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
        tagRepository = mock(TagRepository.class);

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

    @Test
    void productReturnsCorrectItemType() {
        Product product = new Product(NAME, 10, "", DESCRIPTION, PRICE, ProductType.PREPARED, "");
        assertEquals(ItemType.PRODUCT, product.getItemType());
    }

    @Test
    void productStartsWithEmptyRelations() {
        Product product = new Product(NAME, 10, "", DESCRIPTION, PRICE, ProductType.PREPARED, "");

        assertTrue(product.getTags().isEmpty());
        assertTrue(product.getComboProducts().isEmpty());
        assertTrue(product.getProductIngredients().isEmpty());
        assertTrue(product.getOrderProduct().isEmpty());
    }

    @Test
    void productAllowsAddingTags() {
        Product product = new Product(NAME, 10, "", DESCRIPTION, PRICE, ProductType.PREPARED, "");

        Tag tag1 = new Tag("Vegano");
        tag1.setId(1L);

        Tag tag2 = new Tag("Sin TACC");
        tag2.setId(2L);

        product.getTags().add(tag1);
        product.getTags().add(tag2);

        assertEquals(2, product.getTags().size());
    }

    @Test
    void toDTOIncludesBasicProductFields() {
        Product product = new Product(NAME, 10, "photo.jpg", DESCRIPTION, PRICE, ProductType.PREPARED, "photoUrl");
        product.setId(ID);

        var dto = ItemDTO.fromProduct(product);

        assertEquals(NAME, dto.name());
        assertEquals(PRICE, dto.price());
        assertEquals("photoUrl", dto.photoUrl());
    }

    @Test
    void getProductsByFilterReturnsAllWhenNoFilters() {
        var p1 = new Product("A", 10, "", "d1", 50.0, ProductType.PREPARED, "");
        p1.setId(1L);

        var p2 = new Product("B", 10, "", "d2", 150.0, ProductType.PREPARED, "");
        p2.setId(2L);

        when(productRepository.findAll()).thenReturn(List.of(p1, p2));

        var result = productService.getProductsByFilter(new ProductSearchDTO(null, null, null, null));

        assertEquals(2, result.size());
    }

    @Test
    void getProductsByFilterFiltersByPriceRange() {
        var p1 = new Product("A", 10, "", "d1", 50.0, ProductType.PREPARED, "");
        p1.setId(1L);

        var p2 = new Product("B", 10, "", "d2", 150.0, ProductType.PREPARED, "");
        p2.setId(2L);

        when(productRepository.findAll()).thenReturn(List.of(p1, p2));

        var filter = new ProductSearchDTO(null, 60.0, 200.0, null);

        var result = productService.getProductsByFilter(filter);

        assertEquals(1, result.size());
        assertEquals("B", result.get(0).name());
    }

    @Test
    void getProductsByFilterFiltersByName() {
        var p1 = new Product("Empanada Carne", 10, "", "d1", 50.0, ProductType.PREPARED, "");
        p1.setId(1L);

        var p2 = new Product("Pizza", 10, "", "d2", 150.0, ProductType.PREPARED, "");
        p2.setId(2L);

        when(productRepository.findAll()).thenReturn(List.of(p1, p2));

        var result = productService.getProductsByFilter(new ProductSearchDTO("carne", null, null, null));

        assertEquals(1, result.size());
        assertEquals("Empanada Carne", result.get(0).name());
    }

    @Test
    void getProductsByFilterSortsByPriceAscending() {
        var p1 = new Product("B", 10, "", "d1", 200.0, ProductType.PREPARED, "");
        p1.setId(1L);

        var p2 = new Product("A", 10, "", "d2", 50.0, ProductType.PREPARED, "");
        p2.setId(2L);

        when(productRepository.findAll()).thenReturn(List.of(p1, p2));

        var result = productService.getProductsByFilter(new ProductSearchDTO(null, null, null, "price_asc"));

        assertEquals(50.0, result.get(0).price());
    }


    @Test
    void getProductsByFilterSortsByNameDescending() {
        var p1 = new Product("Alfa", 10, "", "d1", 10.0, ProductType.PREPARED, "");
        p1.setId(1L);

        var p2 = new Product("Zeta", 10, "", "d2", 20.0, ProductType.PREPARED, "");
        p2.setId(2L);

        when(productRepository.findAll()).thenReturn(List.of(p1, p2));

        var result = productService.getProductsByFilter(new ProductSearchDTO(null, null, null, "name_desc"));

        assertEquals("Zeta", result.get(0).name());
    }

    @Test
    void deleteProductDeletesWhenExists() throws ItemNotFoundException {
        when(productRepository.existsById(ID)).thenReturn(true);

        productService.deleteProduct(ID);

        verify(productIngredientRepository).deleteByProductId(ID);
        verify(productRepository).deleteById(ID);
    }

    @Test
    void deleteProductThrowsWhenNotFound() {
        when(productRepository.existsById(ID)).thenReturn(false);

        assertThrows(ItemNotFoundException.class, () -> productService.deleteProduct(ID));

        verify(productRepository, never()).deleteById(ID);
    }

    @Test
    void addTagProductSuccessfully() {
        var product = new Product(NAME, 10, "", DESCRIPTION, PRICE, ProductType.PREPARED, "");
        product.setId(ID);

        var tag = new Tag("Promo");
        tag.setId(5L);

        when(productRepository.findById(ID)).thenReturn(Optional.of(product));
        when(tagRepository.findById(5L)).thenReturn(Optional.of(tag));
        when(productRepository.save(product)).thenReturn(product);

        var result = productService.addTagProduct(ID, 5L);

        assertTrue(result.isPresent());
        assertEquals(1, product.getTags().size());
    }

    @Test
    void addTagProductReturnsEmptyWhenProductNotFound() {
        when(productRepository.findById(ID)).thenReturn(Optional.empty());

        var result = productService.addTagProduct(ID, 99L);

        assertTrue(result.isEmpty());
    }

    @Test
    void addTagProductReturnsEmptyWhenTagNotFound() {
        var product = new Product(NAME, 10, "", DESCRIPTION, PRICE, ProductType.PREPARED, "");
        product.setId(ID);

        when(productRepository.findById(ID)).thenReturn(Optional.of(product));
        when(tagRepository.findById(99L)).thenReturn(Optional.empty());

        var result = productService.addTagProduct(ID, 99L);

        assertTrue(result.isEmpty());
    }

    @Test
    void removeTagProductSuccessfully() {
        var product = new Product(NAME, 10, "", DESCRIPTION, PRICE, ProductType.PREPARED, "");
        product.setId(ID);

        var tag = new Tag("Promo");
        tag.setId(5L);
        product.addTag(tag);

        when(productRepository.findById(ID)).thenReturn(Optional.of(product));
        when(tagRepository.findById(5L)).thenReturn(Optional.of(tag));
        when(productRepository.save(product)).thenReturn(product);

        var result = productService.removeTagProduct(ID, 5L);

        assertTrue(result.isPresent());
        assertTrue(product.getTags().isEmpty());
    }
}
