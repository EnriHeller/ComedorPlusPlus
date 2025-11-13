package ar.uba.fi.ingsoft1.product_example.cart;

import ar.uba.fi.ingsoft1.product_example.cartComboItem.CartComboItemDTO;
import ar.uba.fi.ingsoft1.product_example.cartProductItem.CartProductItemDTO;
import ar.uba.fi.ingsoft1.product_example.promotions.model.Promotion;

import java.util.List;

public record CartDTO(
        Long id,
        Double totalPrice,
        List<CartProductItemDTO> products,
        List<CartComboItemDTO> combos
) {
    public CartDTO(Cart cart, List<Promotion> activePromotions) {
        this(
                cart.getId(),
                cart.getTotalPrice(activePromotions),
                cart.getProductItems().stream()
                        .map(CartProductItemDTO::new)
                        .toList(),
                cart.getComboItems().stream()
                        .map(CartComboItemDTO::new)
                        .toList()
        );
    }
}
