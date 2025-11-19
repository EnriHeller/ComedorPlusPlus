package ar.uba.fi.ingsoft1.product_example.OrderCombo;

import ar.uba.fi.ingsoft1.product_example.combo.Combo;
import ar.uba.fi.ingsoft1.product_example.combo.ComboRepository;
import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
import ar.uba.fi.ingsoft1.product_example.orders.Order;
import ar.uba.fi.ingsoft1.product_example.orders.OrderRepository;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.*;

class OrderComboServiceTest {

    private OrderComboRepository orderComboRepository;
    private OrderRepository orderRepository;
    private ComboRepository comboRepository;

    private OrderComboService service;

    @BeforeEach
    void setup() {
        orderComboRepository = mock(OrderComboRepository.class);
        orderRepository = mock(OrderRepository.class);
        comboRepository = mock(ComboRepository.class);

        service = new OrderComboService(orderComboRepository, orderRepository, comboRepository);
    }

    @Test
    void createOrderCombo_savesAndReturnsDTO() {
        Order order = new Order();
        order.setId(10L);
        Combo combo = new Combo();
        combo.setId(20L);
        OrderCombo oc = new OrderCombo();
        OrderComboPK pk = new OrderComboPK(10L, 20L);
        oc.setId(pk);
        oc.setOrder(order);
        oc.setCombo(combo);

        OrderComboCreateDTO dto = new OrderComboCreateDTO(2, 10L, 20L);

        when(orderRepository.getReferenceById(10L)).thenReturn(order);
        when(comboRepository.getReferenceById(20L)).thenReturn(combo);
        when(orderComboRepository.save(any())).thenReturn(oc);

        var result = service.createOrderCombo(dto);

        assertNotNull(result);
        verify(orderComboRepository).save(any(OrderCombo.class));
    }

    @Test
    void createBulk_savesEachEntry() {
        Order order = new Order();
        order.setId(999L);
        Combo combo = new Combo();
        combo.setId(200L);
        OrderCombo oc = new OrderCombo();
        OrderComboPK pk = new OrderComboPK(999L, 200L);
        oc.setId(pk);
        oc.setOrder(order);
        oc.setCombo(combo);

        when(orderRepository.getReferenceById(anyLong())).thenReturn(order);
        when(comboRepository.getReferenceById(anyLong())).thenReturn(combo);
        when(orderComboRepository.save(any())).thenReturn(oc);

        List<OrderComboBulkItemDTO> items = List.of(
                new OrderComboBulkItemDTO(1, 100L),
                new OrderComboBulkItemDTO(3, 200L)
        );

        var result = service.createBulk(999L, items);

        assertThat(result).hasSize(2);
        verify(orderComboRepository, times(2)).save(any(OrderCombo.class));
    }

    @Test
    void getByOrderId_returnsMappedList() {
        Order order = new Order();
        order.setId(5L);

        Combo combo = new Combo();
        combo.setId(20L);

        OrderCombo oc = new OrderCombo();
        OrderComboPK pk = new OrderComboPK(5L, 20L);
        oc.setId(pk);
        oc.setOrder(order);
        oc.setCombo(combo);
        oc.setQuantity(3);

        when(orderComboRepository.findByOrder_Id(5L))
                .thenReturn(List.of(oc));

        var result = service.getByOrderId(5L);

        assertThat(result).hasSize(1);
        verify(orderComboRepository).findByOrder_Id(5L);
    }

    @Test
    void getByOrderName_returnsMappedList() {
        Order order = new Order();
        order.setId(5L);

        Combo combo = new Combo();
        combo.setId(20L);

        OrderCombo oc = new OrderCombo();
        OrderComboPK pk = new OrderComboPK(5L, 20L);
        oc.setId(pk);
        oc.setOrder(order);
        oc.setCombo(combo);
        oc.setQuantity(3);

        when(orderComboRepository.findByOrder_Name("test"))
                .thenReturn(List.of(oc)); // <-- acá estaba el error

        var result = service.getByOrderName("test");

        assertThat(result).hasSize(1);
        verify(orderComboRepository).findByOrder_Name("test");
    }

    @Test
    void getByIds_foundReturnsList() {
        Order order = new Order();
        order.setId(1L);

        Combo combo = new Combo();
        combo.setId(2L);

        OrderCombo oc = new OrderCombo();
        OrderComboPK pk = new OrderComboPK(1L, 2L);
        oc.setId(pk);
        oc.setOrder(order);
        oc.setCombo(combo);
        oc.setQuantity(5);

        when(orderComboRepository.findById(any()))
                .thenReturn(Optional.of(oc));

        var result = service.getByIds(1L, 2L);

        assertThat(result).hasSize(1);
    }

    @Test
    void getByIds_notFoundReturnsEmptyList() {
        when(orderComboRepository.findById(any()))
                .thenReturn(Optional.empty());

        var result = service.getByIds(1L, 2L);

        assertThat(result).isEmpty();
    }

    @Test
    void update_updatesFieldsAndSaves() throws Exception {
        Order order = new Order();
        order.setId(1L);

        Combo combo = new Combo();
        combo.setId(2L);

        OrderCombo oc = new OrderCombo();
        OrderComboPK pk = new OrderComboPK(1L, 2L);
        oc.setId(pk);
        oc.setOrder(order);
        oc.setCombo(combo);
        oc.setQuantity(5);

        OrderComboUpdateDTO update = mock(OrderComboUpdateDTO.class);

        when(orderComboRepository.findById(any())).thenReturn(Optional.of(oc));
        when(orderComboRepository.save(any())).thenReturn(oc);

        var result = service.update(1L, 2L, update);

        assertNotNull(result);
        verify(update).applyTo(oc);
        verify(orderComboRepository).save(oc);
    }

    @Test
    void update_throwsWhenNotFound() {
        when(orderComboRepository.findById(any()))
                .thenReturn(Optional.empty());

        assertThrows(ItemNotFoundException.class,
                () -> service.update(1L, 2L, mock(OrderComboUpdateDTO.class)));
    }

    @Test
    void delete_deletesWhenExists() throws Exception {
        when(orderComboRepository.existsById(any()))
                .thenReturn(true);

        service.delete(1L, 2L);

        verify(orderComboRepository).deleteById(any());
    }

    @Test
    void delete_throwsWhenNotExists() {
        when(orderComboRepository.existsById(any()))
                .thenReturn(false);

        assertThrows(ItemNotFoundException.class,
                () -> service.delete(1L, 2L));

        verify(orderComboRepository, never()).deleteById(any());
    }
}
