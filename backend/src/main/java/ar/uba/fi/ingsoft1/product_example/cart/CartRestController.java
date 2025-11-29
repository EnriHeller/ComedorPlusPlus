package ar.uba.fi.ingsoft1.product_example.cart;

import ar.uba.fi.ingsoft1.product_example.cartComboItem.*;
import ar.uba.fi.ingsoft1.product_example.cartProductItem.*;
import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
import ar.uba.fi.ingsoft1.product_example.common.exception.NotAvailableStockException;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/cart")
@Validated
@RequiredArgsConstructor
@Tag(name = "Cart")
public class CartRestController {
    private final CartService cartService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public CartDTO createCart(@Valid @RequestBody CartCreateDTO data) {
        return cartService.createCart(data);
    }

    @PostMapping("/cart-product")
    @ResponseStatus(HttpStatus.CREATED)
    public CartProductItemDTO createCartProductItem(@Valid @RequestBody CartProductItemCreateDTO data)
            throws NotAvailableStockException {
        return cartService.createCartProductItem(data);
    }

    @PostMapping("/cart-combo")
    @ResponseStatus(HttpStatus.CREATED)
    public CartComboItemDTO createCartComboItem(@Valid @RequestBody CartComboItemCreateDTO data) {
        return cartService.createCartComboItem(data);
    }

    @GetMapping("/{userId}")
    public List<CartDTO> searchCarts(@PathVariable Long userId) {
        return cartService.searchCarts(userId);
    }

    @GetMapping("/cart-product")
    public List<CartProductItemDTO> searchCartProductItems(@RequestParam Optional<Long> cartId,
            @RequestParam Optional<Long> productId) {
        return cartService.searchCartProductItems(new CartProductItemSearchDTO(cartId, productId));
    }

    @GetMapping("/cart-combo")
    public List<CartComboItemDTO> searchCartComboItems(@RequestParam Optional<Long> cartId,
            @RequestParam Optional<Long> comboId) {
        return cartService.searchCartComboItems(new CartComboItemSearchDTO(cartId, comboId));
    }

    @PatchMapping("/cart-product")
    public CartProductItemDTO updateCartProductItem(@Valid @RequestBody CartProductItemUpdateDTO data)
            throws ItemNotFoundException {
        return cartService.updateCartProductItem(data);
    }

    @PatchMapping("/cart-combo")
    public CartComboItemDTO updateCartComboItem(@Valid @RequestBody CartComboItemUpdateDTO data)
            throws ItemNotFoundException {
        return cartService.updateCartComboItem(data);
    }
    @DeleteMapping("/cart-product")
    public void deleteCartProductItem(@RequestBody CartProductItemDeleteDTO data) throws ItemNotFoundException {
        cartService.deleteCartProductItem(data);
    }

    @DeleteMapping("/cart-combo")
    public void deleteCartComboItem(@RequestBody CartComboItemDeleteDTO data) throws ItemNotFoundException {
        cartService.deleteCartComboItem(data);
    }

    @DeleteMapping("/{id}")
    public void deleteCart(@PathVariable Long id) throws ItemNotFoundException {
        cartService.deleteCart(id);
    }

    @DeleteMapping("/{cartId}/items")
    public void clearCart(@PathVariable Long cartId) throws ItemNotFoundException {
        cartService.clearCart(cartId);
    }

}
