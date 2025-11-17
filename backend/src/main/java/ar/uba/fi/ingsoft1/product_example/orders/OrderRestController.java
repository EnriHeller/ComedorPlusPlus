package ar.uba.fi.ingsoft1.product_example.orders;

import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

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
    public Optional<OrderDTO> updateOrder(@PathVariable Long id, @Valid @RequestBody OrderUpdateDTO data) throws ItemNotFoundException {
        return orderService.updateOrder(id, data);
    }

    @DeleteMapping("/{id}")
    public void deleteOrder(@PathVariable Long id) throws ItemNotFoundException {
        orderService.deleteOrder(id);
    }

    @GetMapping("/ready")
    public List<ReadyOrderDTO> getReadyOrders() {
        return orderService.getReadyOrders();
    }

}
