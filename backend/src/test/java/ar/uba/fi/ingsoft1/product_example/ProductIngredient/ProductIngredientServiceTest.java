//package ar.uba.fi.ingsoft1.product_example.ProductIngredient;
//
//import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
//import ar.uba.fi.ingsoft1.product_example.ingredients.Ingredient;
//import ar.uba.fi.ingsoft1.product_example.ingredients.IngredientRepository;
//import ar.uba.fi.ingsoft1.product_example.products.Product;
//import ar.uba.fi.ingsoft1.product_example.products.ProductRepository;
//import org.junit.jupiter.api.BeforeEach;
//import org.junit.jupiter.api.Test;
//
//import java.util.HashSet;
//import java.util.List;
//import java.util.Optional;
//
//import static org.junit.jupiter.api.Assertions.*;
//import static org.mockito.Mockito.*;
//
//class ProductIngredientServiceTest {
//
//    private ProductIngredientRepository productIngredientRepository;
//    private ProductRepository productRepository;
//    private IngredientRepository ingredientRepository;
//    private ProductIngredientService productIngredientService;
//
//    private final Product PRODUCT = new Product(1L, "Empanada", "Carne", null, new HashSet<>(), new HashSet<>(),
//            new HashSet<>());
//    private final Ingredient INGREDIENT = new Ingredient(2L, "Carne", 10, new HashSet<>());
//    private final ProductIngredient PRODUCT_INGREDIENT = new ProductIngredient(new ProductIngredientPK(1L, 2L), PRODUCT,
//            INGREDIENT, 0.5);
//
//    @BeforeEach
//    void setup() {
//        productIngredientRepository = mock(ProductIngredientRepository.class);
//        productRepository = mock(ProductRepository.class);
//        ingredientRepository = mock(IngredientRepository.class);
//
//        when(productRepository.getReferenceById(1L)).thenReturn(PRODUCT);
//        when(ingredientRepository.getReferenceById(2L)).thenReturn(INGREDIENT);
//        when(productIngredientRepository.save(any(ProductIngredient.class))).thenReturn(PRODUCT_INGREDIENT);
//
//        productIngredientService = new ProductIngredientService(productIngredientRepository, productRepository,
//                ingredientRepository);
//    }
//
//    @Test
//    void createProductIngredientSuccessfully() {
//        var dto = new ProductIngredientCreateDTO(0.5, 1L, 2L);
//        var result = productIngredientService.create(dto);
//
//        assertEquals(1L, result.productId());
//        assertEquals(2L, result.ingredientId());
//        assertEquals(0.5, result.quantity());
//        verify(productIngredientRepository).save(any(ProductIngredient.class));
//    }
//
//    @Test
//    void getByProductIdReturnsList() {
//        when(productIngredientRepository.findByProduct_Id(1L))
//                .thenReturn(List.of(PRODUCT_INGREDIENT));
//
//        var result = productIngredientService.getByProductId(1L);
//        assertEquals(1, result.size());
//        assertEquals(2L, result.get(0).ingredientId());
//    }
//
//    @Test
//    void getByIdsReturnsCorrectEntity() throws ItemNotFoundException {
//        when(productIngredientRepository.findById(any(ProductIngredientPK.class)))
//                .thenReturn(Optional.of(PRODUCT_INGREDIENT));
//
//        var result = productIngredientService.getByIds(1L, 2L);
//        assertEquals(1L, result.productId());
//        assertEquals(2L, result.ingredientId());
//    }
//
//    @Test
//    void getByIdsThrowsWhenNotFound() {
//        when(productIngredientRepository.findById(any(ProductIngredientPK.class)))
//                .thenReturn(Optional.empty());
//
//        assertThrows(ItemNotFoundException.class,
//                () -> productIngredientService.getByIds(1L, 2L));
//    }
//
//    @Test
//    void deleteExistingProductIngredient() throws ItemNotFoundException {
//        when(productIngredientRepository.existsById(any(ProductIngredientPK.class)))
//                .thenReturn(true);
//
//        productIngredientService.delete(1L, 2L);
//        verify(productIngredientRepository).deleteById(any(ProductIngredientPK.class));
//    }
//
//    @Test
//    void deleteNonExistingProductIngredientThrows() {
//        when(productIngredientRepository.existsById(any(ProductIngredientPK.class)))
//                .thenReturn(false);
//
//        assertThrows(ItemNotFoundException.class,
//                () -> productIngredientService.delete(1L, 2L));
//    }
//}
