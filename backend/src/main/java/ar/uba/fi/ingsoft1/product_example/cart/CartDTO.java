package ar.uba.fi.ingsoft1.product_example.cart;

import ar.uba.fi.ingsoft1.product_example.cartComboItem.CartComboItemDTO;
import ar.uba.fi.ingsoft1.product_example.cartProductItem.CartProductItemDTO;

import java.util.List;

public record CartDTO(
        Long id,
        Double totalPrice,
        List<CartProductItemDTO> products,
        List<CartComboItemDTO> combos
) {
    public CartDTO(Cart cart) {
        this(
                cart.getId(),
                cart.getTotalPrice(),
                cart.getProductItems().stream()
                        .map(CartProductItemDTO::new)
                        .toList(),
                cart.getComboItems().stream()
                        .map(CartComboItemDTO::new)
                        .toList()
        );
    }
}
