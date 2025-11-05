package ar.uba.fi.ingsoft1.product_example.cart;


import ar.uba.fi.ingsoft1.product_example.cartComboItem.CartComboItemCreateDTO;
import ar.uba.fi.ingsoft1.product_example.cartComboItem.CartComboItemDTO;
import ar.uba.fi.ingsoft1.product_example.cartProductItem.CartProductItemCreateDTO;
import ar.uba.fi.ingsoft1.product_example.cartProductItem.CartProductItemDTO;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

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
}
