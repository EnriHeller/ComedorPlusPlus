package ar.uba.fi.ingsoft1.product_example.orders;

import java.util.List;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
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
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/orders")
@Validated
@RequiredArgsConstructor
@Tag(name = "Orders")
class OrderRestController {

    private final OrderService orderService;

    @GetMapping
    public List<OrderDTO> getOrders(OrderSearchDTO filter) {
        return orderService.getOrdersByName(filter);
    }

    @GetMapping("/{id}")
    public ResponseEntity<OrderDTO> getOrderById(@PathVariable long id) {
        return orderService.getOrderById(id).map(ResponseEntity::ok)
                .orElse(ResponseEntity.status(HttpStatus.NOT_FOUND).build());
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public OrderDTO createOrder(@Valid @RequestBody OrderCreateDTO data) {
        return orderService.createOrder(data);
    }

    @PatchMapping("/{id}")
    public Optional<OrderDTO> updateOrder(@PathVariable Long id, @Valid @RequestBody OrderUpdateDTO data)
            throws ItemNotFoundException {
        return orderService.updateOrder(id, data);
    }

    @DeleteMapping("/{id}")
    public void deleteOrder(@PathVariable Long id) throws ItemNotFoundException {
        orderService.deleteOrder(id);
    }

    @GetMapping("/ready")
    public List<ReadyOrderDTO> getReadyOrders(@RequestParam(required = false) Long userId) {
        return orderService.getReadyOrders(userId);
    }

    // -----------------------
    // Endpoints de States
    // -----------------------

    @PatchMapping("/{id}/pay")
    public OrderDTO payOrder(@PathVariable Long id) throws ItemNotFoundException {
        return orderService.payOrder(id);
    }

    @PatchMapping("/{id}/cancel")
    public OrderDTO cancelOrder(@PathVariable Long id) throws ItemNotFoundException {
        return orderService.cancelOrder(id);
    }

    @PatchMapping("/{id}/mark-ready")
    public OrderDTO markOrderReady(@PathVariable Long id) throws ItemNotFoundException {
        return orderService.markOrderReady(id);
    }

    @PatchMapping("/{id}/complete")
    public OrderDTO completeOrder(@PathVariable Long id) throws ItemNotFoundException {
        return orderService.completeOrder(id);
    }

}
