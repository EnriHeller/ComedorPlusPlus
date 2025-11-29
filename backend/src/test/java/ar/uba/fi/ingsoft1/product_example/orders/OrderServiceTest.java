package ar.uba.fi.ingsoft1.product_example.orders;

import static org.assertj.core.api.AssertionsForClassTypes.assertThat;
import static org.assertj.core.api.AssertionsForInterfaceTypes.assertThat;
import static org.junit.jupiter.api.Assertions.assertAll;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertInstanceOf;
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

import ar.uba.fi.ingsoft1.product_example.OrderCombo.OrderComboRepository;
import ar.uba.fi.ingsoft1.product_example.OrderProduct.OrderProductRepository;
import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
import ar.uba.fi.ingsoft1.product_example.common.exception.NotValidStateTransitionException;
import ar.uba.fi.ingsoft1.product_example.orders.state.CanceledState;
import ar.uba.fi.ingsoft1.product_example.orders.state.CompletedState;
import ar.uba.fi.ingsoft1.product_example.orders.state.PendingState;
import ar.uba.fi.ingsoft1.product_example.orders.state.ProcessingState;
import ar.uba.fi.ingsoft1.product_example.orders.state.ReadyState;
import ar.uba.fi.ingsoft1.product_example.payments.PaymentRepository;
import jakarta.validation.ConstraintViolation;
import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;

class OrderServiceTest {

    private OrderRepository orderRepository;
    private OrderProductRepository orderProductRepository;
    private OrderComboRepository orderComboRepository;
    private PaymentRepository paymentRepository;
    private OrderService orderService;
    private Validator validator;

    @BeforeEach
    void setup() {
        orderRepository = mock(OrderRepository.class);
        orderProductRepository = mock(OrderProductRepository.class);
        orderComboRepository = mock(OrderComboRepository.class);
        paymentRepository = mock(PaymentRepository.class);
        orderService = new OrderService(orderRepository, orderProductRepository, orderComboRepository,
                paymentRepository);

        ValidatorFactory factory = Validation.buildDefaultValidatorFactory();
        validator = factory.getValidator();
    }

    @Test
    void getOrdersByName_returnsMappedResults() {
        Order order1 = new Order();
        order1.setId(1L);
        order1.setName("Pizza");
        order1.setUserId(10L);

        Order order2 = new Order();
        order2.setId(2L);
        order2.setName("Pizzeta");
        order2.setUserId(10L);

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
        Order order = new Order();
        order.setId(1L);
        order.setName("Empanada");
        order.setUserId(10L);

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
        OrderCreateDTO createDTO = new OrderCreateDTO("Hamburguesa", 100.0, 10L);

        Order savedOrder = createDTO.asOrder();
        savedOrder.setStatus(OrderStatus.PENDING);
        savedOrder.setId(1L);

        when(orderRepository.save(any())).thenReturn(savedOrder);

        OrderDTO result = orderService.createOrder(createDTO);

        assertEquals("Hamburguesa", result.name());
        assertEquals(100.0, result.price());
        assertEquals(10L, result.userId());
        verify(orderRepository).save(any());
    }

    @Test
    void createOrder_withNegativePrice_shouldFailValidation() {
        OrderCreateDTO dto = new OrderCreateDTO("Hamburguesa", -50.0, 10L);

        Set<ConstraintViolation<OrderCreateDTO>> violations = validator.validate(dto);

        assertThat(violations).isNotEmpty();
        assertThat(violations.iterator().next().getMessage())
                .contains("must be greater than or equal to 0");
        verifyNoInteractions(orderRepository);
    }

    @Test
    void updateOrder_existingId_updatesAndReturnsDTO() throws ItemNotFoundException {
        Long id = 1L;

        Order existingOrder = new Order();
        existingOrder.setId(id);
        existingOrder.setName("Old");
        existingOrder.setUserId(10L);

        Order updatedOrder = new Order();
        updatedOrder.setId(id);
        updatedOrder.setName("New");
        updatedOrder.setUserId(10L);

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

    @Test
    void deleteOrder_existingId_deletesChildrenThenOrder() throws ItemNotFoundException {
        when(orderRepository.existsById(1L)).thenReturn(true);

        orderService.deleteOrder(1L);

        verify(paymentRepository).deleteByOrderId(1L);
        verify(orderProductRepository).deleteByOrderId(1L);
        verify(orderComboRepository).deleteByOrderId(1L);
        verify(orderRepository).deleteById(1L);
    }


    @Test
    void getReadyOrders_whenUserIdIsNull_returnsAllReadyOrders() {
        Order o1 = new Order(); o1.setUserId(1L); o1.setStatus(OrderStatus.READY);
        Order o2 = new Order(); o2.setUserId(2L); o2.setStatus(OrderStatus.READY);

        when(orderRepository.findByStatus(OrderStatus.READY)).thenReturn(List.of(o1, o2));

        List<ReadyOrderDTO> result = orderService.getReadyOrders(null);

        assertEquals(2, result.size());
    }

    @Test
    void getReadyOrders_filtersByUserId() {
        Order o1 = new Order(); o1.setUserId(10L); o1.setStatus(OrderStatus.READY);
        Order o2 = new Order(); o2.setUserId(20L); o2.setStatus(OrderStatus.READY);

        when(orderRepository.findByStatus(OrderStatus.READY)).thenReturn(List.of(o1, o2));

        List<ReadyOrderDTO> result = orderService.getReadyOrders(20L);

        assertEquals(1, result.size());
    }

    @Test
    void payOrder_shouldCallDomainMethodAndSave() throws Exception {
        Order realOrder = new Order();
        realOrder.setId(5L);
        realOrder.setState(new PendingState()); 
        Order order = org.mockito.Mockito.spy(realOrder);
        when(orderRepository.findById(5L)).thenReturn(Optional.of(order));
        when(orderRepository.save(order)).thenReturn(order);

        orderService.payOrder(5L);

        verify(order).pay();
        verify(orderRepository).save(order);
    }

    @Test
    void payOrder_notFound_throwsException() {
        when(orderRepository.findById(10L)).thenReturn(Optional.empty());
        assertThrows(ItemNotFoundException.class, () -> orderService.payOrder(10L));
    }

        @Test
    void cancelOrder_shouldCallDomainMethodAndSave() throws Exception {
        Order realOrder = new Order();
        realOrder.setId(7L);
        realOrder.setState(new PendingState()); 
        Order order = org.mockito.Mockito.spy(realOrder);
        when(orderRepository.findById(7L)).thenReturn(Optional.of(order));
        when(orderRepository.save(order)).thenReturn(order);

        orderService.cancelOrder(7L);

        verify(order).cancel();
        verify(orderRepository).save(order);
    }

    @Test
    void cancelOrder_notFound_throwsException() {
        when(orderRepository.findById(7L)).thenReturn(Optional.empty());

        assertThrows(ItemNotFoundException.class, () -> orderService.cancelOrder(7L));
    }

    @Test
    void markOrderReady_shouldCallDomainMethodAndSave() throws Exception {
        Order realOrder = new Order();
        realOrder.setId(8L);
        realOrder.setState(new ProcessingState()); 
        Order order = org.mockito.Mockito.spy(realOrder);
        when(orderRepository.findById(8L)).thenReturn(Optional.of(order));
        when(orderRepository.save(order)).thenReturn(order);

        orderService.markOrderReady(8L);

        verify(order).markReady();
        verify(orderRepository).save(order);
    }

    @Test
    void markOrderReady_notFound_throwsException() {
        when(orderRepository.findById(8L)).thenReturn(Optional.empty());

        assertThrows(ItemNotFoundException.class, () -> orderService.markOrderReady(8L));
    }

    @Test
    void completeOrder_shouldCallDomainMethodAndSave() throws Exception {
        Order realOrder = new Order();
        realOrder.setId(9L);
        realOrder.setState(new ReadyState()); 
        Order order = org.mockito.Mockito.spy(realOrder);
        when(orderRepository.findById(9L)).thenReturn(Optional.of(order));
        when(orderRepository.save(order)).thenReturn(order);

        orderService.completeOrder(9L);

        verify(order).markComplete();
        verify(orderRepository).save(order);
    }

    @Test
    void completeOrder_notFound_throwsException() {
        when(orderRepository.findById(9L)).thenReturn(Optional.empty());

        assertThrows(ItemNotFoundException.class, () -> orderService.completeOrder(9L));
    }

    @Test
    void readyOrder_shouldTransitionProcessingToReady() throws Exception {
        Order order = new Order();
        order.setId(10L);
        order.setState(new ProcessingState());
        order.setStatus(OrderStatus.PROCESSING);

        when(orderRepository.findById(10L)).thenReturn(Optional.of(order));
        when(orderRepository.save(order)).thenReturn(order);

        orderService.markOrderReady(10L);

        assertEquals(OrderStatus.READY, order.getStatus());
        assertInstanceOf(ReadyState.class, order.getState());

        verify(orderRepository).save(order);
    }

    @Test
    void readyOrder_shouldFailIfOrderIsReady() {
        Order order = new Order();
        order.setId(11L);
        order.setState(new ReadyState());
        order.setStatus(OrderStatus.READY);

        when(orderRepository.findById(11L)).thenReturn(Optional.of(order));

        assertThrows(NotValidStateTransitionException.class,
            () -> orderService.payOrder(11L));
    }


    @Test
    void readyOrder_shouldFailIfAlreadyReady() {
        Order order = new Order();
        order.setId(12L);
        order.setState(new ReadyState());
        order.setStatus(OrderStatus.READY);

        when(orderRepository.findById(12L)).thenReturn(Optional.of(order));

        assertThrows(NotValidStateTransitionException.class,
            () -> orderService.markOrderReady(12L));
    }

    @Test
    void completeOrder_shouldFailIfProcessing() {
        Order order = new Order();
        order.setId(13L);
        order.setState(new ProcessingState());
        order.setStatus(OrderStatus.PROCESSING);

        when(orderRepository.findById(13L)).thenReturn(Optional.of(order));

        assertThrows(NotValidStateTransitionException.class,
            () -> orderService.completeOrder(13L));
    }

    @Test
    void cancelOrder_shouldFailIfReady() {
        Order order = new Order();
        order.setId(14L);
        order.setState(new ReadyState());
        order.setStatus(OrderStatus.READY);

        when(orderRepository.findById(14L)).thenReturn(Optional.of(order));

        assertThrows(NotValidStateTransitionException.class,
            () -> orderService.cancelOrder(14L));
    }

    @Test
    void completedOrder_shouldRejectAllTransitions() {
        Order order = new Order();
        order.setId(15L);
        order.setState(new CompletedState());
        order.setStatus(OrderStatus.COMPLETED);

        when(orderRepository.findById(15L)).thenReturn(Optional.of(order));

        assertAll(
            () -> assertThrows(NotValidStateTransitionException.class,
                    () -> orderService.payOrder(15L)),
            () -> assertThrows(NotValidStateTransitionException.class,
                    () -> orderService.markOrderReady(15L)),
            () -> assertThrows(NotValidStateTransitionException.class,
                    () -> orderService.completeOrder(15L)),
            () -> assertThrows(NotValidStateTransitionException.class,
                    () -> orderService.cancelOrder(15L))
        );
    }

    @Test
    void canceledOrder_shouldRejectAllTransitions() {
        Order order = new Order();
        order.setId(16L);
        order.setState(new CanceledState());
        order.setStatus(OrderStatus.CANCELED);

        when(orderRepository.findById(16L)).thenReturn(Optional.of(order));

        assertAll(
            () -> assertThrows(NotValidStateTransitionException.class,
                    () -> orderService.payOrder(16L)),
            () -> assertThrows(NotValidStateTransitionException.class,
                    () -> orderService.markOrderReady(16L)),
            () -> assertThrows(NotValidStateTransitionException.class,
                    () -> orderService.completeOrder(16L)),
            () -> assertThrows(NotValidStateTransitionException.class,
                    () -> orderService.cancelOrder(16L))
        );
    }

    @Test
    void completeOrder_shouldTransitionReadyToCompleted() throws Exception {
        Order order = new Order();
        order.setId(17L);
        order.setState(new ReadyState());
        order.setStatus(OrderStatus.READY);

        when(orderRepository.findById(17L)).thenReturn(Optional.of(order));
        when(orderRepository.save(order)).thenReturn(order);

        orderService.completeOrder(17L);

        assertEquals(OrderStatus.COMPLETED, order.getStatus());
        assertInstanceOf(CompletedState.class, order.getState());

        verify(orderRepository).save(order);
    }
}
