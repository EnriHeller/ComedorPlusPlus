package ar.uba.fi.ingsoft1.product_example.OrderProduct;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.NonNull;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/orders-products")
@Validated
@RequiredArgsConstructor
@Tag(name = "OrderProduct")
class OrderProductRestController {

    private final OrderProductService orderProductService;

    @GetMapping("/by-order/{orderId}")
    public List<OrderProductDTO> getByOrderId(@PathVariable Long orderId) {
        return orderProductService.getByOrderId(orderId);
    }

    @GetMapping("/by-order-name")
    public List<OrderProductDTO> getByOrderName(@RequestParam String name) {
        return orderProductService.getByOrderName(name);
    }

    @GetMapping("/{orderId}/{productId}")
    public List<OrderProductDTO> getByIds(@PathVariable Long orderId, @PathVariable Long productId) {
        return orderProductService.getByIds(orderId, productId);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public OrderProductDTO create(@jakarta.validation.Valid @NonNull @RequestBody OrderProductCreateDTO data) {
        return orderProductService.createOrderProduct(data);
    }

    @PostMapping("/bulk/{orderId}")
    @ResponseStatus(HttpStatus.CREATED)
    public List<OrderProductDTO> bulkCreate(
            @PathVariable Long orderId,
            @jakarta.validation.Valid @RequestBody OrderProductsBulkCreateDTO body
    ) {
        return orderProductService.createBulk(orderId, body.products());
    }

    @PatchMapping("/{orderId}/{productId}")
    public OrderProductDTO update(@PathVariable Long orderId, @PathVariable Long productId,
            @RequestBody OrderProductUpdateDTO data) throws ItemNotFoundException {
        return orderProductService.update(orderId, productId, data);
    }

    @DeleteMapping("/{orderId}/{productId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long orderId, @PathVariable Long productId) throws ItemNotFoundException {
        orderProductService.delete(orderId, productId);
    }
}
