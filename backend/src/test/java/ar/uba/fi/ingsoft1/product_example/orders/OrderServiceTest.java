package ar.uba.fi.ingsoft1.product_example.orders;

import static org.assertj.core.api.AssertionsForClassTypes.assertThat;
import static org.assertj.core.api.AssertionsForInterfaceTypes.assertThat;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.when;

import java.util.List;
import java.util.Optional;
import java.util.Set;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
import jakarta.validation.ConstraintViolation;
import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;

class OrderServiceTest {

    private OrderRepository orderRepository;
    private OrderService orderService;
    private Validator validator;


    @BeforeEach
    void setup() {
        orderRepository = mock(OrderRepository.class);
        orderService = new OrderService(orderRepository);

        ValidatorFactory factory = Validation.buildDefaultValidatorFactory();
        validator = factory.getValidator();
    }

    @Test
    void getOrdersByName_returnsMappedResults() {
        Order order1 = new Order(); order1.setId(1L); order1.setName("Pizza");
        Order order2 = new Order(); order2.setId(2L); order2.setName("Pizzeta");

        when(orderRepository.findByNameContaining("Pizz")).thenReturn(List.of(order1, order2));

        OrderSearchDTO filter = new OrderSearchDTO(Optional.of("Pizz"));
        List<OrderDTO> result = orderService.getOrdersByName(filter);

        assertEquals(2, result.size());
        assertEquals("Pizza", result.get(0).name());
        verify(orderRepository).findByNameContaining("Pizz");
    }

    @Test
    void getOrdersByName_withEmptyFilter_usesEmptyString() {
        when(orderRepository.findByNameContaining("")).thenReturn(List.of());
        OrderSearchDTO filter = new OrderSearchDTO(Optional.empty());

        List<OrderDTO> result = orderService.getOrdersByName(filter);

        assertTrue(result.isEmpty());
        verify(orderRepository).findByNameContaining("");
    }

    @Test
    void getOrderById_existingId_returnsOrderDTO() {
        Order order = new Order(); order.setId(1L); order.setName("Empanada");
        when(orderRepository.findById(1L)).thenReturn(Optional.of(order));

        Optional<OrderDTO> result = orderService.getOrderById(1L);

        assertTrue(result.isPresent());
        assertEquals("Empanada", result.get().name());
        verify(orderRepository).findById(1L);
    }

    @Test
    void getOrderById_nonExistingId_returnsEmptyOptional() {
        when(orderRepository.findById(99L)).thenReturn(Optional.empty());

        Optional<OrderDTO> result = orderService.getOrderById(99L);

        assertTrue(result.isEmpty());
        verify(orderRepository).findById(99L);
    }

    @Test
    void createOrder_savesAndReturnsDTO() {
        OrderCreateDTO createDTO = new OrderCreateDTO("Hamburguesa", 100.0);
        Order orderToSave = new Order("Hamburguesa", 100.0);

        Order savedOrder = new Order("Hamburguesa", 100.0);
        savedOrder.setId(1L);

        when(orderRepository.save(orderToSave)).thenReturn(savedOrder);

        OrderDTO result = orderService.createOrder(createDTO);

        assertEquals("Hamburguesa", result.name());
        assertEquals(100.0, result.price());
        verify(orderRepository).save(orderToSave);
    }

    @Test
    void createOrder_withNegativePrice_shouldFailValidation() {
        OrderCreateDTO dto = new OrderCreateDTO("Hamburguesa", -50.0);

        Set<ConstraintViolation<OrderCreateDTO>> violations = validator.validate(dto);

        assertThat(violations).isNotEmpty();
        assertThat(violations.iterator().next().getMessage())
                .contains("must be greater than or equal to 0");
        verifyNoInteractions(orderRepository);
    }


    @Test
    void updateOrder_existingId_updatesAndReturnsDTO() throws ItemNotFoundException {
        Long id = 1L;
        Order existingOrder = new Order(); existingOrder.setId(id); existingOrder.setName("Old");
        Order updatedOrder = new Order(); updatedOrder.setId(id); updatedOrder.setName("New");

        OrderUpdateDTO updateDTO = mock(OrderUpdateDTO.class);

        when(orderRepository.existsById(id)).thenReturn(true);
        when(orderRepository.findById(id)).thenReturn(Optional.of(existingOrder));
        when(updateDTO.applyTo(existingOrder)).thenReturn(updatedOrder);
        when(orderRepository.save(updatedOrder)).thenReturn(updatedOrder);

        Optional<OrderDTO> result = orderService.updateOrder(id, updateDTO);

        assertTrue(result.isPresent());
        assertEquals("New", result.get().name());
        verify(orderRepository).save(updatedOrder);
    }

    @Test
    void updateOrder_nonExistingId_throwsException() {
        when(orderRepository.existsById(999L)).thenReturn(false);

        assertThrows(ItemNotFoundException.class,
                () -> orderService.updateOrder(999L, mock(OrderUpdateDTO.class)));

        verify(orderRepository, never()).save(any());
    }

    @Test
    void updateOrder_withNegativePrice_shouldFailValidation() throws ItemNotFoundException {
        OrderUpdateDTO updateDTO = new OrderUpdateDTO(Optional.empty(), Optional.of(-100.0));

        Set<ConstraintViolation<OrderUpdateDTO>> violations = validator.validate(updateDTO);

        assertThat(violations).isNotEmpty();
        assertThat(violations.iterator().next().getMessage())
                .contains("must be greater than or equal to 0");

        when(orderRepository.existsById(1L)).thenReturn(true);
        when(orderRepository.findById(1L)).thenReturn(Optional.of(new Order("Test", 50.0)));

        verify(orderRepository, never()).save(any());
    }

    @Test
    void deleteOrder_existingId_deletesSuccessfully() throws ItemNotFoundException {
        when(orderRepository.existsById(1L)).thenReturn(true);

        orderService.deleteOrder(1L);

        verify(orderRepository).deleteById(1L);
    }

    @Test
    void deleteOrder_nonExistingId_throwsException() {
        when(orderRepository.existsById(99L)).thenReturn(false);

        assertThrows(ItemNotFoundException.class, () -> orderService.deleteOrder(99L));

        verify(orderRepository, never()).deleteById(anyLong());
    }
}
