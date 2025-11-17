package ar.uba.fi.ingsoft1.product_example.OrderCombo;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import ar.uba.fi.ingsoft1.product_example.combo.ComboRepository;
import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
import ar.uba.fi.ingsoft1.product_example.orders.OrderRepository;
import lombok.RequiredArgsConstructor;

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

    public List<OrderComboDTO> createBulk(Long orderId, List<OrderComboBulkItemDTO> comboDTOs) {
        return comboDTOs.stream().map(dto -> {

            var fixedDto = new OrderComboCreateDTO(
                    dto.quantity(),
                    orderId,
                    dto.comboId()
            );

            var orderCombo = fixedDto.asOrderCombo(
                    orderRepository::getReferenceById,
                    comboRepository::getReferenceById
            );

            return new OrderComboDTO(orderComboRepository.save(orderCombo));
        }).toList();
    }

    public List<OrderComboDTO> getByOrderId(Long orderId) {
        return orderComboRepository.findByOrder_Id(orderId).stream().map(OrderComboDTO::new).toList();
    }

    public List<OrderComboDTO> getByOrderName(String name) {
        return orderComboRepository.findByOrder_Name(name).stream().map(OrderComboDTO::new).toList();
    }

    public List<OrderComboDTO> getByIds(Long orderId, Long comboId) {
        var id = new OrderComboPK(orderId, comboId);
        return orderComboRepository.findById(id).map(OrderComboDTO::new).stream().toList();
    }

    public OrderComboDTO update(Long orderId, Long comboId, OrderComboUpdateDTO data) throws ItemNotFoundException {
        var id = new OrderComboPK(orderId, comboId);
        var oc = orderComboRepository.findById(id).orElseThrow(() -> new ItemNotFoundException("OrderCombo", id));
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
