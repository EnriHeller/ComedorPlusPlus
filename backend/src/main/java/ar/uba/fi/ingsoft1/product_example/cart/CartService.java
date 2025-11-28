package ar.uba.fi.ingsoft1.product_example.cart;

import ar.uba.fi.ingsoft1.product_example.ComboProduct.ComboProduct;
import ar.uba.fi.ingsoft1.product_example.ProductIngredient.ProductIngredient;
import ar.uba.fi.ingsoft1.product_example.cartComboItem.*;
import ar.uba.fi.ingsoft1.product_example.cartProductItem.*;
import ar.uba.fi.ingsoft1.product_example.combo.Combo;
import ar.uba.fi.ingsoft1.product_example.combo.ComboRepository;
import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
import ar.uba.fi.ingsoft1.product_example.common.exception.NotAvailableStockException;
import ar.uba.fi.ingsoft1.product_example.ingredients.Ingredient;
import ar.uba.fi.ingsoft1.product_example.ingredients.IngredientRepository;
import ar.uba.fi.ingsoft1.product_example.products.Product;
import ar.uba.fi.ingsoft1.product_example.products.ProductRepository;
import ar.uba.fi.ingsoft1.product_example.promotions.PromotionService;
import ar.uba.fi.ingsoft1.product_example.promotions.model.Promotion;
import ar.uba.fi.ingsoft1.product_example.user.UserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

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
    private final IngredientRepository ingredientRepository;


    private void validateStock(Cart cart) {
        for (Product product : productRepository.findAll()) {
            int demandedQuantity = cart.countProducts(product.getId());
            if (demandedQuantity > product.getStock()) {
                throw new NotAvailableStockException(
                        product.getName(), demandedQuantity, product.getStock()
                );
            }
        }
        for (Ingredient ingredient : ingredientRepository.findAll()) {
            int demandedQuantity = cart.countIngredients(ingredient.getId());
            if (demandedQuantity > ingredient.getQuantity()) {
                throw new NotAvailableStockException(
                        ingredient.getName(), demandedQuantity, ingredient.getQuantity()
                );
            }
        }
    }


    public CartDTO createCart(CartCreateDTO data) {
        Cart cart = data.asCart(userRepository::getReferenceById);
        cartRepository.save(cart);
        List<Promotion> activePromotions = promotionService.getActivePromotions();
        return new CartDTO(cart, activePromotions);
    }

    public CartProductItemDTO createCartProductItem(CartProductItemCreateDTO data) throws NotAvailableStockException {
        Long cartId = data.cartId();
        Long productId = data.productId();
        int quantityToAdd = data.quantity();

        Cart cart = cartRepository.getReferenceById(cartId);
        CartProductItem item = cartProductItemRepository
                .findByCartIdAndProductId(cartId, productId)
                .orElse(null);

        if (item == null) {
            item = data.asCartProductItem(
                    cartRepository::getReferenceById,
                    productRepository::getReferenceById
            );
            cart.getProductItems().add(item);
        } else {
            item.setQuantity(item.getQuantity() + quantityToAdd);
        }
        validateStock(cart);
        CartProductItem saved = cartProductItemRepository.save(item);
        return new CartProductItemDTO(saved);
    }

    public CartComboItemDTO createCartComboItem(CartComboItemCreateDTO data) throws NotAvailableStockException {
        Long cartId = data.cartId();
        Long comboId = data.comboId();
        int quantityToAdd = data.quantity();
        Cart cart = cartRepository.getReferenceById(cartId);
        CartComboItem item = cartComboItemRepository
                .findByCartIdAndComboId(cartId, comboId)
                .orElse(null);

        if (item == null) {
            item = data.asCartComboItem(
                    cartRepository::getReferenceById,
                    comboRepository::getReferenceById
            );
            cart.getComboItems().add(item);
        } else {
            item.setQuantity(item.getQuantity() + quantityToAdd);
        }
        validateStock(cart);
        CartComboItem saved = cartComboItemRepository.save(item);
        return new CartComboItemDTO(saved);
    }

    public List<CartDTO> searchCarts(Long userId) {
        if (userId == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Debe especificarse un userId");
        }

        if (!userRepository.existsById(userId)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "El usuario con id " + userId + " no existe"
            );
        }

        var carts = cartRepository.findAllByUserId(userId);

        if (carts.isEmpty()) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "El usuario con id " + userId + " no existe"
            );
        }

        List<Promotion> activePromotions = promotionService.getActivePromotions();
        return carts.stream()
                .map(cart -> new CartDTO(cart, activePromotions))
                .toList();
    }

    public List<CartProductItemDTO> searchCartProductItems(CartProductItemSearchDTO filters) {
        var items = cartProductItemRepository.findAll();

        var filtered = items.stream()
                .filter(i -> filters.cartId().map(id -> i.getCart().getId().equals(id)).orElse(true))
                .filter(i -> filters.productId().map(id -> i.getProduct().getId().equals(id)).orElse(true))
                .toList();

        if (filters.productId().isPresent() && filtered.isEmpty()) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "No se encontraron items para el productId " + filters.productId().get()
            );
        }

        return filtered.stream()
                .map(CartProductItemDTO::new)
                .toList();
    }

    public List<CartComboItemDTO> searchCartComboItems(CartComboItemSearchDTO filters) {
        var items = cartComboItemRepository.findAll();

        var filtered = items.stream()
                .filter(i -> filters.cartId().map(id -> i.getCart().getId().equals(id)).orElse(true))
                .filter(i -> filters.comboId().map(id -> i.getCombo().getId().equals(id)).orElse(true))
                .toList();

        if (filters.comboId().isPresent() && filtered.isEmpty()) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "No se encontraron items para el comboId " + filters.comboId().get()
            );
        }

        return filtered.stream()
                .map(CartComboItemDTO::new)
                .toList();
    }

    public CartProductItemDTO updateCartProductItem(CartProductItemUpdateDTO data) throws ItemNotFoundException, NotAvailableStockException{
        var item = cartProductItemRepository.findById(data.productId()).orElseThrow(() -> new ItemNotFoundException("CartProductItem", data.productId()));
        data.applyTo(item);
        cartProductItemRepository.save(item);
        Cart cart = cartRepository.findById(item.getCart().getId())
                .orElseThrow(() -> new ItemNotFoundException("Cart", item.getCart().getId()));

        validateStock(cart);
        return new CartProductItemDTO(cartProductItemRepository.save(item));
    }

    public CartComboItemDTO updateCartComboItem(CartComboItemUpdateDTO data) throws ItemNotFoundException {
        var item = cartComboItemRepository.findById(data.comboId()).orElseThrow(() -> new ItemNotFoundException("CartComboItem", data.comboId()));
        data.applyTo(item);
        cartComboItemRepository.save(item);
        Cart cart = cartRepository.findById(item.getCart().getId())
                .orElseThrow(() -> new ItemNotFoundException("Cart", item.getCart().getId()));
        validateStock(cart);
        return new CartComboItemDTO(cartComboItemRepository.save(item));
    }

    public void deleteCartProductItem(CartProductItemDeleteDTO data) throws ItemNotFoundException {
        if (!cartProductItemRepository.existsById(data.productId())) {
            throw new ItemNotFoundException("CartProductItem", data.productId());
        }
        cartProductItemRepository.deleteById(data.productId());
    }

    public void deleteCartComboItem(CartComboItemDeleteDTO data) throws ItemNotFoundException {
        if (!cartComboItemRepository.existsById(data.comboId())) {
            throw new ItemNotFoundException("CartComboItem", data.comboId());
        }
        cartComboItemRepository.deleteById(data.comboId());
    }

    public void deleteCart(Long cartId) throws ItemNotFoundException {
        if (!cartRepository.existsById(cartId)) {
            throw new ItemNotFoundException("Cart", cartId);
        }
        cartRepository.deleteById(cartId);
    }

    public void clearCart(Long cartId) throws ItemNotFoundException {
        Cart cart = cartRepository.findById(cartId)
                .orElseThrow(() -> new ItemNotFoundException("Cart", cartId));
        cart.clear();
        cartRepository.save(cart);
    }
}