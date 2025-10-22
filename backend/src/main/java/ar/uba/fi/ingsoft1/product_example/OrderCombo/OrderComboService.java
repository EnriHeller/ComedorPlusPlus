package ar.uba.fi.ingsoft1.product_example.OrderCombo;

import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
import ar.uba.fi.ingsoft1.product_example.orders.OrderRepository;
import ar.uba.fi.ingsoft1.product_example.combo.ComboRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
@RequiredArgsConstructor
class OrderComboService {

    private final OrderComboRepository orderComboRepository;
    private final OrderRepository orderRepository;
    private final ComboRepository comboRepository;

    public OrderComboDTO createOrderCombo(OrderComboCreateDTO data) {
        var orderCombo = data.asOrderCombo(orderRepository::getReferenceById, comboRepository::getReferenceById);
        return new OrderComboDTO(orderComboRepository.save(orderCombo));
    }

    public List<OrderComboDTO> getByOrderId(Long orderId) {
        return orderComboRepository.findByOrder_Id(orderId)
                .stream()
                .map(OrderComboDTO::new)
                .toList();
    }

    public List<OrderComboDTO> getByOrderName(String name) {
        return orderComboRepository.findByOrder_Name(name)
                .stream()
                .map(OrderComboDTO::new)
                .toList();
    }

    public OrderComboDTO getByIds(Long orderId, Long comboId) throws ItemNotFoundException {
        var id = new OrderComboPK(orderId, comboId);
        var oc = orderComboRepository.findById(id)
                .orElseThrow(() -> new ItemNotFoundException("OrderCombo", id));
        return new OrderComboDTO(oc);
    }

    public OrderComboDTO update(Long orderId, Long comboId, OrderComboUpdateDTO data) throws ItemNotFoundException {
        var id = new OrderComboPK(orderId, comboId);
        var oc = orderComboRepository.findById(id)
                .orElseThrow(() -> new ItemNotFoundException("OrderCombo", id));
        data.applyTo(oc);
        return new OrderComboDTO(orderComboRepository.save(oc));
    }

    public void delete(Long orderId, Long comboId) throws ItemNotFoundException {
        var id = new OrderComboPK(orderId, comboId);
        if (!orderComboRepository.existsById(id)) {
            throw new ItemNotFoundException("OrderCombo", id);
        }
        orderComboRepository.deleteById(id);
    }
}
