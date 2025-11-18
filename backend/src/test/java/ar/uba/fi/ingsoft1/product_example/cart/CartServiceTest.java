package ar.uba.fi.ingsoft1.product_example.cart;

import ar.uba.fi.ingsoft1.product_example.cartComboItem.CartComboItem;
import ar.uba.fi.ingsoft1.product_example.cartComboItem.CartComboItemCreateDTO;
import ar.uba.fi.ingsoft1.product_example.cartComboItem.CartComboItemDTO;
import ar.uba.fi.ingsoft1.product_example.cartComboItem.CartComboItemRepository;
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

    @BeforeEach
    void setup() {
        cartRepository = mock(CartRepository.class);
        userRepository = mock(UserRepository.class);
        productRepository = mock(ProductRepository.class);
        comboRepository = mock(ComboRepository.class);
        cartProductItemRepository = mock(CartProductItemRepository.class);
        cartComboItemRepository = mock(CartComboItemRepository.class);
        promotionService = mock(PromotionService.class);

        cartService = new CartService(cartRepository, userRepository, productRepository, comboRepository, cartProductItemRepository, cartComboItemRepository, promotionService);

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
        
        CartProductItem item = new CartProductItem();
        item.setId(10L);
        item.setQuantity(1);
        item.setProduct(product);

        when(cartProductItemRepository.findById(10L))
                .thenReturn(Optional.of(item));
        when(cartProductItemRepository.save(any()))
                .thenReturn(item);

        var dto = new CartProductItemUpdateDTO(10L, 20L, Optional.of(20));

        CartProductItemDTO result = cartService.updateCartProductItem(dto);

        assertEquals(20, result.quantity());
    }

    @Test
    void deleteCartProductItem_ThrowsWhenNotExists() {
        when(cartProductItemRepository.existsById(7L)).thenReturn(false);

        var dto = new CartProductItemDeleteDTO(7L, 20L);

        assertThrows(ItemNotFoundException.class,
                () -> cartService.deleteCartProductItem(dto));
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
}
