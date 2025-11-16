package ar.uba.fi.ingsoft1.product_example.OrderCombo;

import java.util.List;

import jakarta.validation.Valid;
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
@RequestMapping("/orders-combos")
@Validated
@RequiredArgsConstructor
@Tag(name = "OrderCombo")
class OrderComboRestController {

    private final OrderComboService orderComboService;

    @GetMapping("/by-order/{orderId}")
    public List<OrderComboDTO> getByOrderId(@PathVariable Long orderId) {
        return orderComboService.getByOrderId(orderId);
    }

    @GetMapping("/by-order-name")
    public List<OrderComboDTO> getByOrderName(@RequestParam String name) {
        return orderComboService.getByOrderName(name);
    }

    @GetMapping("/{orderId}/{comboId}")
    public List<OrderComboDTO> getByIds(@PathVariable Long orderId, @PathVariable Long comboId) {
        return orderComboService.getByIds(orderId, comboId);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public OrderComboDTO create(@jakarta.validation.Valid @NonNull @RequestBody OrderComboCreateDTO data) {
        return orderComboService.createOrderCombo(data);
    }

    @PostMapping("/bulk/{orderId}")
    public List<OrderComboDTO> bulkCreate(
            @PathVariable Long orderId,
            @Valid @RequestBody OrderCombosBulkCreateDTO body
    ) {
        return orderComboService.createBulk(orderId, body.combos());
    }

    @PatchMapping("/{orderId}/{comboId}")
    public OrderComboDTO update(@PathVariable Long orderId, @PathVariable Long comboId,
            @RequestBody OrderComboUpdateDTO data) throws ItemNotFoundException {
        return orderComboService.update(orderId, comboId, data);
    }

    @DeleteMapping("/{orderId}/{comboId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long orderId, @PathVariable Long comboId) throws ItemNotFoundException {
        orderComboService.delete(orderId, comboId);
    }
}
