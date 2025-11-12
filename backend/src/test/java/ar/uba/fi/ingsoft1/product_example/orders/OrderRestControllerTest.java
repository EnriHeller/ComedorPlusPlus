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
        var dto = new OrderDTO(1L, "Pedido", 100.0, OrderStatus.PENDING);
        when(orderService.getOrderById(1L)).thenReturn(Optional.of(dto));

        mockMvc.perform(get("/orders/1")).andExpect(status().isOk()).andExpect(jsonPath("$.id").value(1))
                .andExpect(jsonPath("$.name").value("Pedido")).andExpect(jsonPath("$.status").value("PENDING"));
    }

    @Test
    @WithMockUser
    void getAbsentOrderByIdReturnsNotFound() throws Exception {
        when(orderService.getOrderById(1L)).thenReturn(Optional.empty());

        mockMvc.perform(get("/orders/1"))
                .andExpect(status().isNotFound());
    }

    @Test
    @WithMockUser(roles = { "ADMIN" }) // Privilegios de Admin
    void createOrderReturnsCreated() throws Exception {
        var result = new OrderDTO(1L, "Pedido Nuevo", 200.0, OrderStatus.PENDING);
        when(orderService.createOrder(new OrderCreateDTO("Pedido Nuevo", 200.0))).thenReturn(result);

        mockMvc.perform(post("/orders").contentType(MediaType.APPLICATION_JSON)
                .content("{\"name\":\"Pedido Nuevo\",\"price\":200}")).andExpect(status().isCreated())
                .andExpect(jsonPath("$.name").value("Pedido Nuevo")).andExpect(jsonPath("$.status").value("PENDING"));
    }

    @Test
    @WithMockUser
    void updateOrderChangesStatusSuccessfully() throws Exception {
        var updated = new OrderDTO(1L, "Pedido", 100.0, OrderStatus.PROCESSING);
        when(orderService.updateOrder(eq(1L), any(OrderUpdateDTO.class))).thenReturn(Optional.of(updated));

        mockMvc.perform(
                patch("/orders/1").contentType(MediaType.APPLICATION_JSON).content("{\"status\":\"PROCESSING\"}"))
                .andExpect(status().isOk()).andExpect(jsonPath("$.status").value("PROCESSING"));
    }

    @Test
    @WithMockUser(roles = { "ADMIN" }) // Con privilegios de Admin
    void updateOrderStatusSuccessfully() throws Exception {
        long id = 1L;
        var updated = new OrderDTO(id, "Pedido 1", 100.0, OrderStatus.PROCESSING);
        when(orderService.updateOrder(eq(id), any(OrderUpdateDTO.class))).thenReturn(Optional.of(updated));

        var request = patch("/orders/" + id).contentType(MediaType.APPLICATION_JSON)
                .content("{\"status\":\"PROCESSING\"}");

        mockMvc.perform(request).andExpect(status().isOk()).andExpect(jsonPath("$.status").value("PROCESSING"));
    }

    @Test
    @WithMockUser(roles = { "ADMIN" }) // Con privilegios de Admin
    void updateOrderStatusNotFound() throws Exception {
        when(orderService.updateOrder(eq(99L), any(OrderUpdateDTO.class)))
                .thenThrow(new ItemNotFoundException("Order not found", 99L));

        var request = patch("/orders/99")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"status\":\"PROCESSING\"}");

        mockMvc.perform(request)
                .andExpect(status().isNotFound());
    }

}
