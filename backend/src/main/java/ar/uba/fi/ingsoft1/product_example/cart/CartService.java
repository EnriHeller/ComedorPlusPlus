package ar.uba.fi.ingsoft1.product_example.cart;

import ar.uba.fi.ingsoft1.product_example.cartComboItem.CartComboItemCreateDTO;
import ar.uba.fi.ingsoft1.product_example.cartComboItem.CartComboItemDTO;
import ar.uba.fi.ingsoft1.product_example.cartComboItem.CartComboItemRepository;
import ar.uba.fi.ingsoft1.product_example.cartProductItem.CartProductItemCreateDTO;
import ar.uba.fi.ingsoft1.product_example.cartProductItem.CartProductItemDTO;
import ar.uba.fi.ingsoft1.product_example.cartProductItem.CartProductItemRepository;
import ar.uba.fi.ingsoft1.product_example.combo.ComboRepository;
import ar.uba.fi.ingsoft1.product_example.products.ProductRepository;
import ar.uba.fi.ingsoft1.product_example.user.UserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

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

}