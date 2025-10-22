package ar.uba.fi.ingsoft1.product_example.OrderProduct;

import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.NonNull;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.List;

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
    public OrderProductDTO getByIds(
            @PathVariable Long orderId,
            @PathVariable Long productId
    ) throws ItemNotFoundException {
        return orderProductService.getByIds(orderId, productId);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public OrderProductDTO create(
            @NonNull @RequestBody OrderProductCreateDTO data
    ) {
        return orderProductService.createOrderProduct(data);
    }

    @PatchMapping("/{orderId}/{productId}")
    public OrderProductDTO update(
            @PathVariable Long orderId,
            @PathVariable Long productId,
            @RequestBody OrderProductUpdateDTO data
    ) throws ItemNotFoundException {
        return orderProductService.update(orderId, productId, data);
    }

    @DeleteMapping("/{orderId}/{productId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(
            @PathVariable Long orderId,
            @PathVariable Long productId
    ) throws ItemNotFoundException {
        orderProductService.delete(orderId, productId);
    }
}
