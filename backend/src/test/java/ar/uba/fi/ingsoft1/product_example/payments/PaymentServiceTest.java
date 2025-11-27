package ar.uba.fi.ingsoft1.product_example.payments;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.doAnswer;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.util.List;
import java.util.Optional;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.junit.jupiter.MockitoExtension;

import ar.uba.fi.ingsoft1.product_example.orders.Order;
import ar.uba.fi.ingsoft1.product_example.orders.OrderRepository;
import ar.uba.fi.ingsoft1.product_example.orders.OrderStatus;

@ExtendWith(MockitoExtension.class)
class PaymentServiceTest {

    private PaymentRepository paymentRepository;
    private OrderRepository orderRepository;
    private org.springframework.context.ApplicationContext context;
    private PaymentStrategy cardPaymentStrategy;

    PaymentService paymentService;

    @BeforeEach
    void setup() {
        paymentRepository = mock(PaymentRepository.class);
        orderRepository = mock(OrderRepository.class);
        context = mock(org.springframework.context.ApplicationContext.class);
        cardPaymentStrategy = mock(PaymentStrategy.class); 

        paymentService = new PaymentService(paymentRepository, orderRepository, context);
    }

    @Test
    void createPayment_approvedNonCash_updatesOrderToProcessing() {

        Order order = new Order();
        order.setId(10L);
        order.setStatus(OrderStatus.PENDING);
        order.rebuildState();

        when(orderRepository.findById(10L)).thenReturn(Optional.of(order));

        when(context.getBean("cardPaymentStrategy")).thenReturn(cardPaymentStrategy);

        doAnswer(inv -> {
            Payment p = inv.getArgument(0);
            p.setStatus(PaymentStatus.APPROVED);
            return null;
        }).when(cardPaymentStrategy).processPayment(any());

        PaymentCreateDTO dto = new PaymentCreateDTO(
                10L,
                100.0,
                PaymentType.CARD
        );

        when(paymentRepository.save(any())).thenAnswer(inv -> {
            Payment p = inv.getArgument(0);
            p.setId(1L);
            return p;
        });

        PaymentDTO result = paymentService.createPayment(dto);

        assertEquals(1L, result.id());
        assertEquals(PaymentStatus.APPROVED, result.status());
        assertEquals(OrderStatus.PROCESSING, order.getStatus());

        verify(orderRepository).save(order);
        verify(paymentRepository).save(any());
    }

    @Test
    void createPayment_rejectedNonCash_updatesOrderToCanceled() {

        Order order = new Order();
        order.setId(10L);
        order.setStatus(OrderStatus.PENDING);
        order.rebuildState();

        when(orderRepository.findById(10L)).thenReturn(Optional.of(order));

        when(context.getBean("walletPaymentStrategy")).thenReturn(cardPaymentStrategy);

        doAnswer(inv -> {
            Payment p = inv.getArgument(0);
            p.setStatus(PaymentStatus.REJECTED);
            return null;
        }).when(cardPaymentStrategy).processPayment(any());

        PaymentCreateDTO dto = new PaymentCreateDTO(
                10L,
                100.0,
                PaymentType.WALLET
        );

        paymentService.createPayment(dto);

        assertEquals(OrderStatus.CANCELED, order.getStatus());
        verify(orderRepository).save(order);
    }

    @Test
    void createPayment_cashDoesNotModifyOrder() {
        Order order = new Order();
        order.setId(10L);
        order.setStatus(OrderStatus.PENDING);
        order.rebuildState();

        when(orderRepository.findById(10L)).thenReturn(Optional.of(order));
        when(context.getBean("cashPaymentStrategy")).thenReturn(cardPaymentStrategy);

        doAnswer(inv -> {
            Payment p = inv.getArgument(0);
            p.setStatus(PaymentStatus.APPROVED);
            return null;
        }).when(cardPaymentStrategy).processPayment(any());

        PaymentCreateDTO dto = new PaymentCreateDTO(
                10L,
                100.0,
                PaymentType.CASH
        );

        paymentService.createPayment(dto);

        assertEquals(OrderStatus.PENDING, order.getStatus());
        verify(orderRepository, never()).save(any());
    }

    @Test
    void createPayment_orderNotFound_throwsException() {
        when(orderRepository.findById(99L)).thenReturn(Optional.empty());

        PaymentCreateDTO dto = new PaymentCreateDTO(99L, 100.0, PaymentType.CARD);

        assertThrows(IllegalArgumentException.class,
                () -> paymentService.createPayment(dto));
    }

    @Test
    void confirmPayment_approved_updatesOrder() {

        Order order = new Order();
        order.setStatus(OrderStatus.PENDING);
        order.rebuildState();

        Payment payment = new Payment(order, 50.0);
        payment.setId(1L);

        when(paymentRepository.findById(1L)).thenReturn(Optional.of(payment));

        Optional<PaymentDTO> result = paymentService.confirmPayment(1L, true);

        assertTrue(result.isPresent());
        assertEquals(PaymentStatus.APPROVED, payment.getStatus());
        assertEquals(OrderStatus.PROCESSING, order.getStatus());

        verify(orderRepository).save(order);
    }

    @Test
    void confirmPayment_notFound_returnsEmpty() {
        when(paymentRepository.findById(1L)).thenReturn(Optional.empty());
        assertTrue(paymentService.confirmPayment(1L, true).isEmpty());
    }

    @Test
    void getPaymentById_found_returnsDTO() {
        Order order = new Order();
        Payment payment = new Payment(order, 80.0);
        payment.setId(5L);
        payment.setStatus(PaymentStatus.APPROVED);

        when(paymentRepository.findById(5L)).thenReturn(Optional.of(payment));

        Optional<PaymentDTO> result = paymentService.getPaymentById(5L);

        assertTrue(result.isPresent());
        assertEquals(5L, result.get().id());
        assertEquals(PaymentStatus.APPROVED, result.get().status());
    }

    @Test
    void getPaymentById_notFound_returnsEmpty() {
        when(paymentRepository.findById(50L)).thenReturn(Optional.empty());

        Optional<PaymentDTO> result = paymentService.getPaymentById(50L);

        assertTrue(result.isEmpty());
    }

    @Test
void getAllPayments_returnsMappedDTOList() {
    Order order = new Order();

    Payment p1 = new Payment(order, 10.0);
    p1.setId(1L);
    p1.setStatus(PaymentStatus.APPROVED);

    Payment p2 = new Payment(order, 20.0);
    p2.setId(2L);
    p2.setStatus(PaymentStatus.REJECTED);

    when(paymentRepository.findAll()).thenReturn(List.of(p1, p2));

    List<PaymentDTO> result = paymentService.getAllPayments();

    assertEquals(2, result.size());
    assertEquals(1L, result.get(0).id());
    assertEquals(2L, result.get(1).id());
    assertEquals(PaymentStatus.APPROVED, result.get(0).status());
    assertEquals(PaymentStatus.REJECTED, result.get(1).status());
}

    @Test
    void getAllPayments_emptyList_returnsEmptyList() {
        when(paymentRepository.findAll()).thenReturn(List.of());

        List<PaymentDTO> result = paymentService.getAllPayments();

        assertTrue(result.isEmpty());
    }


}
