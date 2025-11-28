package ar.uba.fi.ingsoft1.product_example.cart;

import ar.uba.fi.ingsoft1.product_example.cartComboItem.CartComboItem;
import ar.uba.fi.ingsoft1.product_example.cartComboItem.CartComboItemCreateDTO;
import ar.uba.fi.ingsoft1.product_example.cartComboItem.CartComboItemDTO;
import ar.uba.fi.ingsoft1.product_example.cartComboItem.CartComboItemDeleteDTO;
import ar.uba.fi.ingsoft1.product_example.cartComboItem.CartComboItemRepository;
import ar.uba.fi.ingsoft1.product_example.cartComboItem.CartComboItemSearchDTO;
import ar.uba.fi.ingsoft1.product_example.cartComboItem.CartComboItemUpdateDTO;
import ar.uba.fi.ingsoft1.product_example.cartProductItem.CartProductItem;
import ar.uba.fi.ingsoft1.product_example.cartProductItem.CartProductItemCreateDTO;
import ar.uba.fi.ingsoft1.product_example.cartProductItem.CartProductItemDTO;
import ar.uba.fi.ingsoft1.product_example.cartProductItem.CartProductItemDeleteDTO;
import ar.uba.fi.ingsoft1.product_example.cartProductItem.CartProductItemRepository;
import ar.uba.fi.ingsoft1.product_example.cartProductItem.CartProductItemSearchDTO;
import ar.uba.fi.ingsoft1.product_example.cartProductItem.CartProductItemUpdateDTO;
import ar.uba.fi.ingsoft1.product_example.combo.Combo;
import ar.uba.fi.ingsoft1.product_example.combo.ComboRepository;
import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
import ar.uba.fi.ingsoft1.product_example.ingredients.IngredientRepository;
import ar.uba.fi.ingsoft1.product_example.orders.OrderRepository;
import ar.uba.fi.ingsoft1.product_example.products.Product;
import ar.uba.fi.ingsoft1.product_example.products.ProductCreateDTO;
import ar.uba.fi.ingsoft1.product_example.products.ProductDTO;
import ar.uba.fi.ingsoft1.product_example.products.ProductRepository;
import ar.uba.fi.ingsoft1.product_example.products.ProductType;
import ar.uba.fi.ingsoft1.product_example.promotions.PromotionService;
import ar.uba.fi.ingsoft1.product_example.promotions.model.Promotion;
import ar.uba.fi.ingsoft1.product_example.user.UserRepository;
import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

public class CartServiceTest {
    private CartRepository cartRepository;
    private CartService cartService;
    private Validator validator;

    private UserRepository userRepository;
    private ProductRepository productRepository;
    private ComboRepository comboRepository;
    private CartProductItemRepository cartProductItemRepository;
    private CartComboItemRepository cartComboItemRepository;
    private PromotionService promotionService;
    private IngredientRepository ingredientRepository;

    @BeforeEach
    void setup() {
        cartRepository = mock(CartRepository.class);
        userRepository = mock(UserRepository.class);
        productRepository = mock(ProductRepository.class);
        comboRepository = mock(ComboRepository.class);
        cartProductItemRepository = mock(CartProductItemRepository.class);
        cartComboItemRepository = mock(CartComboItemRepository.class);
        promotionService = mock(PromotionService.class);
        ingredientRepository = mock(IngredientRepository.class);
        cartService = new CartService(cartRepository, userRepository, productRepository, comboRepository, cartProductItemRepository, cartComboItemRepository, promotionService, ingredientRepository);
        ValidatorFactory factory = Validation.buildDefaultValidatorFactory();
        validator = factory.getValidator();
    }

    @Test
    void createWritesToDatabase() {
        var newCart = new CartCreateDTO(2L);
        cartService.createCart(newCart);
        verify(cartRepository).save(any(Cart.class));
    }

    @Test
    void createCartProductItem_SavesAndReturnsDTO() {
        var dto = new CartProductItemCreateDTO(5, 1L, 2L);

        Cart cart = new Cart();
        cart.setId(1L);

        Product product = new Product();
        product.setId(2L);
        product.setPrice(10.0);
        product.setStock(5);

        CartProductItem saved = new CartProductItem();
        saved.setId(10L);
        saved.setCart(cart);
        saved.setProduct(product);
        saved.setQuantity(5);


        when(cartRepository.getReferenceById(1L)).thenReturn(cart);
        when(productRepository.getReferenceById(2L)).thenReturn(product);


        when(cartProductItemRepository.save(any(CartProductItem.class)))
                .thenReturn(saved);

        CartProductItemDTO response = cartService.createCartProductItem(dto);

        assertEquals(10L, response.id());
        assertEquals(2L, response.productId());
        assertEquals(5, response.quantity());

        verify(cartProductItemRepository).save(any(CartProductItem.class));
    }

    @Test
    void createCartComboItem_SavesAndReturnsDTO() {
        var dto = new CartComboItemCreateDTO(2, 1L, 3L);

        Cart cart = new Cart();
        cart.setId(1L);

        Combo combo = new Combo();
        combo.setId(3L);
        combo.setPrice(20.0);

        CartComboItem saved = new CartComboItem();
        saved.setId(20L);
        saved.setCart(cart);
        saved.setCombo(combo);
        saved.setQuantity(2);

        when(cartRepository.getReferenceById(1L)).thenReturn(cart);
        when(comboRepository.getReferenceById(3L)).thenReturn(combo);
        when(cartComboItemRepository.save(any())).thenReturn(saved);

        CartComboItemDTO response = cartService.createCartComboItem(dto);

        assertEquals(20L, response.id());
    }

    @Test
    void searchCarts_WhenUserHasNoCarts_ThrowsNotFound() {
        Long userId = 5L;

        when(userRepository.existsById(userId)).thenReturn(true);
        when(cartRepository.findAllByUserId(userId)).thenReturn(List.of());

        ResponseStatusException ex = assertThrows(
                ResponseStatusException.class,
                () -> cartService.searchCarts(userId)
        );

        assertEquals(HttpStatus.NOT_FOUND, ex.getStatusCode());
        assertTrue(ex.getReason().contains("El usuario con id 5 no existe"));
    }

    @Test
    void searchCarts_ThrowsWhenUserIdNull() {
        assertThrows(ResponseStatusException.class,
                () -> cartService.searchCarts(null));
    }

    @Test
    void searchCarts_ThrowsWhenUserNotFound() {
        when(userRepository.existsById(9L)).thenReturn(false);

        var ex = assertThrows(ResponseStatusException.class,
                () -> cartService.searchCarts(9L));

        assertEquals(HttpStatus.NOT_FOUND, ex.getStatusCode());
    }

    @Test
    void searchCarts_ReturnsListOfDTOs() {
        when(userRepository.existsById(5L)).thenReturn(true);

        Cart cart = new Cart();
        cart.setId(100L);

        when(cartRepository.findAllByUserId(5L)).thenReturn(List.of(cart));
        when(promotionService.getActivePromotions()).thenReturn(List.of());

        var result = cartService.searchCarts(5L);

        assertEquals(1, result.size());
        assertEquals(100L, result.get(0).id());
    }

    @Test
    void searchCartProductItems_ReturnsAll() {
        Cart cart = new Cart();
        cart.setId(1L);

        Product product = new Product();
        product.setId(2L);
        product.setPrice(10.0);

        CartProductItem item = new CartProductItem();
        item.setId(10L);
        item.setCart(cart);
        item.setProduct(product);
        item.setQuantity(5);

        when(cartProductItemRepository.findAll()).thenReturn(List.of(item));

        var filters = new CartProductItemSearchDTO(Optional.empty(), Optional.empty());
        var result = cartService.searchCartProductItems(filters);

        assertEquals(1, result.size());
    }

    @Test
    void searchCartProductItems_ThrowsWhenProductNotFound() {
        when(cartProductItemRepository.findAll()).thenReturn(List.of());

        var filters = new CartProductItemSearchDTO(Optional.empty(), Optional.of(9L));

        assertThrows(ResponseStatusException.class,
                () -> cartService.searchCartProductItems(filters));
    }


    @Test
    void updateCartProductItem_UpdatesAndReturnsDTO() throws Exception {
        Product product = new Product();
        product.setId(2L);
        product.setPrice(10.0);

        Cart cart = new Cart();
        cart.setId(1L);

        CartProductItem item = new CartProductItem();
        item.setId(10L);
        item.setQuantity(1);
        item.setProduct(product);
        item.setCart(cart);

        when(cartRepository.findById(1L)).thenReturn(Optional.of(cart));
        when(cartProductItemRepository.findById(10L))
                .thenReturn(Optional.of(item));
        when(cartProductItemRepository.save(any()))
                .thenReturn(item);

        var dto = new CartProductItemUpdateDTO(10L, 20L, Optional.of(20));

        CartProductItemDTO result = cartService.updateCartProductItem(dto);

        assertEquals(20, result.quantity());
    }

    @Test
    void deleteCartProductItem_WhenExists_DeletesSuccessfully() throws Exception {
        var dto = new CartProductItemDeleteDTO(7L, 10L);

        when(cartProductItemRepository.existsById(7L)).thenReturn(true);

        cartService.deleteCartProductItem(dto);

        verify(cartProductItemRepository).deleteById(7L);
    }

    @Test
    void deleteCartProductItem_ThrowsWhenNotExists() {
        when(cartProductItemRepository.existsById(7L)).thenReturn(false);

        var dto = new CartProductItemDeleteDTO(7L, 20L);

        assertThrows(ItemNotFoundException.class,
                () -> cartService.deleteCartProductItem(dto));
    }

    @Test
    void searchCartComboItems_ReturnsAll() {
        Cart cart = new Cart();
        cart.setId(1L);

        Combo combo = new Combo();
        combo.setId(2L);
        combo.setPrice(10.0);

        CartComboItem item = new CartComboItem();
        item.setId(10L);
        item.setCart(cart);
        item.setCombo(combo);
        item.setQuantity(5);

        when(cartComboItemRepository.findAll()).thenReturn(List.of(item));

        var filters = new CartComboItemSearchDTO(Optional.empty(), Optional.empty());
        var result = cartService.searchCartComboItems(filters);

        assertEquals(1, result.size());
    }

    @Test
    void searchCartComboItems_ThrowsWhenComboNotFound() {
        when(cartComboItemRepository.findAll()).thenReturn(List.of());

        var filters = new CartComboItemSearchDTO(Optional.empty(), Optional.of(9L));

        assertThrows(ResponseStatusException.class,
                () -> cartService.searchCartComboItems(filters));
    }

    @Test
    void updateCartComboItem_UpdatesAndReturnsDTO() throws Exception {
        Combo combo = new Combo();
        combo.setId(2L);
        combo.setPrice(10.0);

        Cart cart = new Cart();
        cart.setId(1L);
        
        CartComboItem item = new CartComboItem();
        item.setId(10L);
        item.setQuantity(1);
        item.setCombo(combo);
        item.setCart(cart);

        when(cartRepository.findById(1L)).thenReturn(Optional.of(cart));
        when(cartComboItemRepository.findById(10L))
                .thenReturn(Optional.of(item));
        when(cartComboItemRepository.save(any()))
                .thenReturn(item);

        var dto = new CartComboItemUpdateDTO(10L, 20L, Optional.of(20));

        CartComboItemDTO result = cartService.updateCartComboItem(dto);

        assertEquals(20, result.quantity());
    }

    @Test
    void deleteCartComboItem_WhenExists_DeletesSuccessfully() throws Exception {
        var dto = new CartComboItemDeleteDTO(9L, 10L);

        when(cartComboItemRepository.existsById(9L)).thenReturn(true);

        cartService.deleteCartComboItem(dto);

        verify(cartComboItemRepository).deleteById(9L);
    }

    @Test
    void deleteCartComboItem_ThrowsWhenNotExists() {
        when(cartComboItemRepository.existsById(7L)).thenReturn(false);

        var dto = new CartComboItemDeleteDTO(7L, 20L);

        assertThrows(ItemNotFoundException.class,
                () -> cartService.deleteCartComboItem(dto));
    }

    @Test
    void clearCart_CallsClearAndSave() throws Exception {
        Cart cart = spy(new Cart());
        cart.setId(8L);

        when(cartRepository.findById(8L)).thenReturn(Optional.of(cart));

        cartService.clearCart(8L);

        verify(cart).clear();
        verify(cartRepository).save(cart);
    }

    @Test
    void deleteCart_WhenExists_DeletesSuccessfully() throws Exception {
        when(cartRepository.existsById(5L)).thenReturn(true);

        cartService.deleteCart(5L);

        verify(cartRepository).deleteById(5L);
    }

    @Test
    void deleteCart_WhenNotExists_ThrowsException() {
        when(cartRepository.existsById(5L)).thenReturn(false);

        assertThrows(ItemNotFoundException.class, () ->
            cartService.deleteCart(5L)
        );
    }
}

