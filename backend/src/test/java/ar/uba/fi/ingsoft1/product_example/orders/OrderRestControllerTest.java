package ar.uba.fi.ingsoft1.product_example.orders;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.util.Optional;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
import ar.uba.fi.ingsoft1.product_example.config.security.JwtService;
import ar.uba.fi.ingsoft1.product_example.config.security.SecurityConfig;

@WebMvcTest(controllers = OrderRestController.class)
@Import({ SecurityConfig.class, JwtService.class })
class OrderRestControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private OrderService orderService;

    @Test
    @WithMockUser
    void getExistingOrderByIdReturnsOk() throws Exception {
        var dto = new OrderDTO(1L, "Pedido", 100.0, OrderStatus.PENDING, 10L);

        when(orderService.getOrderById(1L)).thenReturn(Optional.of(dto));

        mockMvc.perform(get("/orders/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(1))
                .andExpect(jsonPath("$.name").value("Pedido"))
                .andExpect(jsonPath("$.status").value("PENDING"))
                .andExpect(jsonPath("$.userId").value(10));
    }

    @Test
    @WithMockUser
    void getAbsentOrderByIdReturnsNotFound() throws Exception {
        when(orderService.getOrderById(1L)).thenReturn(Optional.empty());

        mockMvc.perform(get("/orders/1"))
                .andExpect(status().isNotFound());
    }

    @Test
    @WithMockUser(roles = { "ADMIN" })
    void createOrderReturnsCreated() throws Exception {
        var result = new OrderDTO(1L, "Pedido Nuevo", 200.0, OrderStatus.PENDING, 10L);

        when(orderService.createOrder(any(OrderCreateDTO.class))).thenReturn(result);

        mockMvc.perform(post("/orders")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"name\":\"Pedido Nuevo\",\"price\":200,\"userId\":10}"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.name").value("Pedido Nuevo"))
                .andExpect(jsonPath("$.status").value("PENDING"))
                .andExpect(jsonPath("$.userId").value(10));
    }

    @Test
    @WithMockUser
    void updateOrderChangesStatusSuccessfully() throws Exception {
        var updated = new OrderDTO(1L, "Pedido", 100.0, OrderStatus.PROCESSING, 5L);

        when(orderService.updateOrder(eq(1L), any(OrderUpdateDTO.class)))
                .thenReturn(Optional.of(updated));

        mockMvc.perform(patch("/orders/1")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"status\":\"PROCESSING\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("PROCESSING"))
                .andExpect(jsonPath("$.userId").value(5));
    }

    @Test
    @WithMockUser(roles = { "ADMIN" })
    void updateOrderStatusSuccessfully() throws Exception {
        long id = 1L;
        var updated = new OrderDTO(id, "Pedido 1", 100.0, OrderStatus.PROCESSING, 99L);

        when(orderService.updateOrder(eq(id), any(OrderUpdateDTO.class)))
                .thenReturn(Optional.of(updated));

        mockMvc.perform(patch("/orders/" + id)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"status\":\"PROCESSING\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("PROCESSING"))
                .andExpect(jsonPath("$.userId").value(99));
    }

    @Test
    @WithMockUser(roles = { "ADMIN" })
    void updateOrderStatusNotFound() throws Exception {
        when(orderService.updateOrder(eq(99L), any(OrderUpdateDTO.class)))
                .thenThrow(new ItemNotFoundException("Order not found", 99L));

        mockMvc.perform(patch("/orders/99")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"status\":\"PROCESSING\"}"))
                .andExpect(status().isNotFound());
    }
}
