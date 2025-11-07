package ar.uba.fi.ingsoft1.product_example.cart;

import ar.uba.fi.ingsoft1.product_example.cartComboItem.CartComboItemCreateDTO;
import ar.uba.fi.ingsoft1.product_example.cartComboItem.CartComboItemDTO;
import ar.uba.fi.ingsoft1.product_example.cartComboItem.CartComboItemRepository;
import ar.uba.fi.ingsoft1.product_example.cartComboItem.CartComboItemSearchDTO;
import ar.uba.fi.ingsoft1.product_example.cartProductItem.CartProductItemCreateDTO;
import ar.uba.fi.ingsoft1.product_example.cartProductItem.CartProductItemDTO;
import ar.uba.fi.ingsoft1.product_example.cartProductItem.CartProductItemRepository;
import ar.uba.fi.ingsoft1.product_example.cartProductItem.CartProductItemSearchDTO;
import ar.uba.fi.ingsoft1.product_example.combo.ComboRepository;
import ar.uba.fi.ingsoft1.product_example.products.ProductRepository;
import ar.uba.fi.ingsoft1.product_example.user.UserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@Transactional
@RequiredArgsConstructor
public class CartService {
    private final CartRepository cartRepository;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;
    private final ComboRepository comboRepository;
    private final CartProductItemRepository cartProductItemRepository;
    private final CartComboItemRepository cartComboItemRepository;

    public CartDTO createCart(CartCreateDTO data) {
        var cart = data.asCart(userRepository::getReferenceById);
        return new CartDTO(cartRepository.save(cart));
    }

    public CartProductItemDTO createCartProductItem(CartProductItemCreateDTO data) {
        var entity = data.asCartProductItem(
                cartRepository::getReferenceById,
                productRepository::getReferenceById
        );
        return new CartProductItemDTO(cartProductItemRepository.save(entity));
    }

    public CartComboItemDTO createCartComboItem(CartComboItemCreateDTO data) {
        var entity = data.asCartComboItem(
                cartRepository::getReferenceById,
                comboRepository::getReferenceById
        );
        return new CartComboItemDTO(cartComboItemRepository.save(entity));
    }

    public List<CartDTO> searchCarts(CartSearchDTO filters) {
        Long userId = filters.userId().orElse(null);
        var carts = cartRepository.findAllByUserId(userId);
        return carts.stream().map(CartDTO::new).toList();
    }

    public List<CartProductItemDTO> searchCartProductItems(CartProductItemSearchDTO filters) {
        var items = cartProductItemRepository.findAll();

        return items.stream()
                .filter(i -> filters.cartId().map(id -> i.getCart().getId().equals(id)).orElse(true))
                .filter(i -> filters.productId().map(id -> i.getProduct().getId().equals(id)).orElse(true))
                .map(CartProductItemDTO::new)
                .toList();
    }

    public List<CartComboItemDTO> searchCartComboItems(CartComboItemSearchDTO filters) {
        var items = cartComboItemRepository.findAll();

        return items.stream()
                .filter(i -> filters.cartId().map(id -> i.getCart().getId().equals(id)).orElse(true))
                .filter(i -> filters.comboId().map(id -> i.getCombo().getId().equals(id)).orElse(true))
                .map(CartComboItemDTO::new)
                .toList();
    }


}