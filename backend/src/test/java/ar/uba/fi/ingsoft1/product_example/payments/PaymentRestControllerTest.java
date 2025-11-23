package ar.uba.fi.ingsoft1.product_example.payments;

import org.junit.jupiter.api.Test;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;

import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import ar.uba.fi.ingsoft1.product_example.config.security.JwtService;
import ar.uba.fi.ingsoft1.product_example.config.security.SecurityConfig;

import java.util.Optional;
import java.time.LocalDateTime;
import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(PaymentRestController.class)
@Import({ SecurityConfig.class, JwtService.class })
class PaymentRestControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private PaymentService paymentService;

    @Test    
    @WithMockUser(roles = { "ADMIN" })
    void createPaymentReturns201() throws Exception {
        PaymentDTO dto = new PaymentDTO(1L, 30.0, PaymentStatus.PENDING, 3L,LocalDateTime.now(), LocalDateTime.now());

        when(paymentService.createPayment(any())).thenReturn(dto);

        mockMvc.perform(post("/payments")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {"orderId": 3, "amount": 30.0 , "type": "CASH"}
                """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(1))
                .andExpect(jsonPath("$.status").value("PENDING"));
    }

    @Test
    @WithMockUser(roles = { "ADMIN" })
    void createPaymentRejectedReturns402() throws Exception {
        PaymentDTO dto = new PaymentDTO(2L, 100.0, PaymentStatus.REJECTED, 9L,LocalDateTime.now(), LocalDateTime.now());
        when(paymentService.createPayment(any())).thenReturn(dto);

        mockMvc.perform(post("/payments")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {"orderId": 9, "amount": 100.0, "type": "CASH"}
                """))
                .andExpect(status().isPaymentRequired())
                .andExpect(jsonPath("$.status").value("REJECTED"));
    }

    @Test
    @WithMockUser(roles = { "ADMIN" })
    void createPaymentBadRequest() throws Exception {
        when(paymentService.createPayment(any()))
                .thenThrow(new IllegalArgumentException("Order not found"));

        mockMvc.perform(post("/payments")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {"orderId": 999, "amount": 50.0, "type": "CASH"}
                """))
                .andExpect(status().isBadRequest())
                .andExpect(content().string("Order not found"));
    }

    @Test
    @WithMockUser(roles = { "ADMIN" })
    void getAllPaymentsReturnsList() throws Exception {
        List<PaymentDTO> list = List.of(
                new PaymentDTO(1L, 100.0, PaymentStatus.PENDING, 10L,LocalDateTime.now(), LocalDateTime.now()),
                new PaymentDTO(2L, 200.0, PaymentStatus.APPROVED, 20L,LocalDateTime.now(), LocalDateTime.now())
        );

        when(paymentService.getAllPayments()).thenReturn(list);

        mockMvc.perform(get("/payments"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(2));
    }

    @Test
    @WithMockUser(roles = { "ADMIN" })
    void getPaymentByIdFound() throws Exception {
        when(paymentService.getPaymentById(5L))
                .thenReturn(Optional.of(new PaymentDTO(2L, 30.0, PaymentStatus.APPROVED, 5L,LocalDateTime.now(), LocalDateTime.now())));

        mockMvc.perform(get("/payments/5"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(2));
    }

    @Test
    @WithMockUser(roles = { "ADMIN" })
    void getPaymentByIdNotFound() throws Exception {
        when(paymentService.getPaymentById(77L)).thenReturn(Optional.empty());

        mockMvc.perform(get("/payments/77"))
                .andExpect(status().isNotFound());
    }

    @Test
    @WithMockUser(roles = { "ADMIN" })
    void confirmPaymentReturns200() throws Exception {
        PaymentDTO dto = new PaymentDTO(4L, 50.0, PaymentStatus.APPROVED, 9L, LocalDateTime.now(), LocalDateTime.now());

        when(paymentService.confirmPayment(eq(9L), eq(true)))
                .thenReturn(Optional.of(dto));

        mockMvc.perform(post("/payments/9/confirm?approved=true"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(4));
    }

    @Test
    @WithMockUser(roles = { "ADMIN" })
    void confirmPaymentNotFound() throws Exception {
        when(paymentService.confirmPayment(eq(10L), eq(false)))
                .thenReturn(Optional.empty());

        mockMvc.perform(post("/payments/10/confirm?approved=false"))
                .andExpect(status().isNotFound());
    }
}
