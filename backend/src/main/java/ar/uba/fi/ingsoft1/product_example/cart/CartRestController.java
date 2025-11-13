package ar.uba.fi.ingsoft1.product_example.cart;


import ar.uba.fi.ingsoft1.product_example.cartComboItem.CartComboItemCreateDTO;
import ar.uba.fi.ingsoft1.product_example.cartComboItem.CartComboItemDTO;
import ar.uba.fi.ingsoft1.product_example.cartComboItem.CartComboItemSearchDTO;
import ar.uba.fi.ingsoft1.product_example.cartComboItem.CartComboItemUpdateDTO;
import ar.uba.fi.ingsoft1.product_example.cartProductItem.CartProductItemCreateDTO;
import ar.uba.fi.ingsoft1.product_example.cartProductItem.CartProductItemDTO;
import ar.uba.fi.ingsoft1.product_example.cartProductItem.CartProductItemSearchDTO;
import ar.uba.fi.ingsoft1.product_example.cartProductItem.CartProductItemUpdateDTO;
import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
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
    public CartProductItemDTO createCartProductItem(@Valid @RequestBody CartProductItemCreateDTO data) {
        return cartService.createCartProductItem(data);
    }

    @PostMapping("/cart-combo")
    @ResponseStatus(HttpStatus.CREATED)
    public CartComboItemDTO createCartComboItem(@Valid @RequestBody CartComboItemCreateDTO data) {
        return cartService.createCartComboItem(data);
    }

    @GetMapping
    public List<CartDTO> searchCarts(@RequestParam Optional<Long> userId) {
        return cartService.searchCarts(new CartSearchDTO(userId));
    }

    @GetMapping("/cart-product")
    public List<CartProductItemDTO> searchCartProductItems(@RequestParam Optional<Long> cartId, @RequestParam Optional<Long> productId) {
        return cartService.searchCartProductItems(new CartProductItemSearchDTO(cartId, productId));
    }

    @GetMapping("/cart-combo")
    public List<CartComboItemDTO> searchCartComboItems(@RequestParam Optional<Long> cartId, @RequestParam Optional<Long> comboId) {
        return cartService.searchCartComboItems(new CartComboItemSearchDTO(cartId, comboId));
    }

    @PatchMapping("/cart-product")
    public CartProductItemDTO updateCartProductItem(@Valid @RequestBody CartProductItemUpdateDTO data) throws ItemNotFoundException {
        return cartService.updateCartProductItem(data);
    }

    @PatchMapping("/cart-combo")
    public CartComboItemDTO updateCartComboItem(@Valid @RequestBody CartComboItemUpdateDTO data) throws ItemNotFoundException {
        return cartService.updateCartComboItem(data);
    }
    @DeleteMapping("/cart-product/{id}")
    public void deleteCartProductItem(@PathVariable Long id) throws ItemNotFoundException {
        cartService.deleteCartProductItem(id);
    }

    @DeleteMapping("/cart-combo/{id}")
    public void deleteCartComboItem(@PathVariable Long id) throws ItemNotFoundException {
        cartService.deleteCartComboItem(id);
    }

}
