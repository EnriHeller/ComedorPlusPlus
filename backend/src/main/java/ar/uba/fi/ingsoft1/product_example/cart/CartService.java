package ar.uba.fi.ingsoft1.product_example.cart;

import ar.uba.fi.ingsoft1.product_example.cartComboItem.*;
import ar.uba.fi.ingsoft1.product_example.cartProductItem.*;
import ar.uba.fi.ingsoft1.product_example.combo.ComboRepository;
import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
import ar.uba.fi.ingsoft1.product_example.products.ProductRepository;
import ar.uba.fi.ingsoft1.product_example.promotions.PromotionService;
import ar.uba.fi.ingsoft1.product_example.promotions.model.Promotion;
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
    private final PromotionService promotionService;

    public CartDTO createCart(CartCreateDTO data) {
        Cart cart = data.asCart(userRepository::getReferenceById);
        cartRepository.save(cart);
        List<Promotion> activePromotions = promotionService.getActivePromotions();
        return new CartDTO(cart, activePromotions);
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
        List<Promotion> activePromotions = promotionService.getActivePromotions();
        return carts.stream()
                .map(cart -> new CartDTO(cart, activePromotions))
                .toList();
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

    public CartProductItemDTO updateCartProductItem(CartProductItemUpdateDTO data) throws ItemNotFoundException {
        var item = cartProductItemRepository.findById(data.id()).orElseThrow(() -> new ItemNotFoundException("CartProductItem", data.id()));
        data.applyTo(item);
        return new CartProductItemDTO(cartProductItemRepository.save(item));
    }

    public CartComboItemDTO updateCartComboItem(CartComboItemUpdateDTO data) throws ItemNotFoundException {
        var item = cartComboItemRepository.findById(data.id()).orElseThrow(() -> new ItemNotFoundException("CartComboItem", data.id()));
        data.applyTo(item);
        return new CartComboItemDTO(cartComboItemRepository.save(item));
    }

    public void deleteCartProductItem(Long id) throws ItemNotFoundException {
        if (!cartProductItemRepository.existsById(id)) {
            throw new ItemNotFoundException("CartProductItem", id);
        }
        cartProductItemRepository.deleteById(id);
    }

    public void deleteCartComboItem(Long id) throws ItemNotFoundException {
        if (!cartComboItemRepository.existsById(id)) {
            throw new ItemNotFoundException("CartComboItem", id);
        }
        cartComboItemRepository.deleteById(id);
    }


}