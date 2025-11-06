package ar.uba.fi.ingsoft1.product_example.orders;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.util.List;
import java.util.Optional;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;

class OrderServiceTest {

    private OrderRepository orderRepository;
    private OrderService orderService;
    private Order ORDER;

    @BeforeEach
    void setup() {
        orderRepository = mock(OrderRepository.class);
        orderService = new OrderService(orderRepository);

        ORDER = new Order("Pedido1", 100.0);
        ORDER.setId(1L);
        ORDER.setStatus(OrderStatus.PENDING);
    }

    @Test
    void createOrderStartsWithPendingStatus() {
        var createDTO = new OrderCreateDTO("PedidoTest", 150.0);
        var savedOrder = new Order("PedidoTest", 150.0);
        savedOrder.setId(1L);

        when(orderRepository.save(any(Order.class))).thenReturn(savedOrder);

        var result = orderService.createOrder(createDTO);
        assertEquals(OrderStatus.PENDING, result.status());
        assertEquals(1L, result.id());
        assertEquals("PedidoTest", result.name());
    }

    // @Test
    // void updateOrderChangesStatusAndPrice() throws ItemNotFoundException {
    // var updateDTO = new OrderUpdateDTO(Optional.of(OrderStatus.PROCESSING),
    // Optional.of(200));

    // Mock del repositorio
    // when(orderRepository.findById(1L)).thenReturn(Optional.of(ORDER));
    // when(orderRepository.save(any(Order.class))).thenAnswer(inv -> {
    // Order updated = inv.getArgument(0);
    // updated.setId(1L);
    // return updated;
    // });

    // var result = orderService.updateOrder(1L, updateDTO);

    // assertTrue(result.isPresent());
    // assertEquals(OrderStatus.PROCESSING, result.get().status());
    // assertEquals(200, result.get().price());
    // }

    @Test
    void getOrdersByNameReturnsList() {
        // Aseguramos que el ORDER tenga id
        ORDER.setId(1L);

        when(orderRepository.findByNameContaining("Ped")).thenReturn(List.of(ORDER));

        var result = orderService.getOrdersByName(new OrderSearchDTO(Optional.of("Ped")));
        assertEquals(1, result.size());
        assertEquals(1L, result.get(0).id());
        assertEquals("Pedido1", result.get(0).name());
        assertEquals(100.0, result.get(0).price());
        assertEquals(OrderStatus.PENDING, result.get(0).status());
    }

    @Test
    void deleteExistingOrder() throws ItemNotFoundException {
        when(orderRepository.existsById(1L)).thenReturn(true);

        orderService.deleteOrder(1L);
        verify(orderRepository).deleteById(1L);
    }

    @Test
    void deleteNonExistingOrderThrows() {
        when(orderRepository.existsById(1L)).thenReturn(false);

        assertThrows(ItemNotFoundException.class,
                () -> orderService.deleteOrder(1L));
    }

    // @Test
    // void updateOrderChangesStatus() throws ItemNotFoundException {
    // var order = new Order(1L, "Pedido", 100, Set.of(), Set.of(),
    // OrderStatus.PENDING);
    // when(orderRepository.findById(1L)).thenReturn(Optional.of(order));
    // when(orderRepository.save(any(Order.class))).thenAnswer(inv ->
    // inv.getArgument(0));

    // var dto = new OrderUpdateDTO(Optional.of(OrderStatus.PROCESSING),
    // Optional.empty());
    // var result = orderService.updateOrder(1L, dto);

    // assertTrue(result.isPresent());
    // assertEquals(OrderStatus.PROCESSING, result.get().status());
    // }

}
