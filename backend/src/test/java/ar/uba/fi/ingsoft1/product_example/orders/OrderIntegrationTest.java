package ar.uba.fi.ingsoft1.product_example.orders;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.*;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import java.util.Map;

@SpringBootTest
@AutoConfigureMockMvc
class OrderIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private OrderRepository orderRepository;

    @MockitoBean
    private JavaMailSender javaMailSender;

    private final ObjectMapper mapper = new ObjectMapper();

    @BeforeEach
    void setup() {
        orderRepository.deleteAll();
    }

    // --------------------
    // CREATE
    // --------------------

    @Test
    @WithMockUser(roles = "ADMIN")
    void createValidOrderReturnsCreated() throws Exception {

        Map<String, Object> body = Map.of(
                "name", "Pedido Test",
                "price", 100,
                "userId", 10
        );

        mockMvc.perform(post("/orders")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(body)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id", notNullValue()))
                .andExpect(jsonPath("$.name").value("Pedido Test"))
                .andExpect(jsonPath("$.price").value(100))
                .andExpect(jsonPath("$.status").value("PENDING"))
                .andExpect(jsonPath("$.userId").value(10));
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void createOrderWithNegativePriceReturnsBadRequest() throws Exception {

        Map<String, Object> body = Map.of(
                "name", "Pedido Erróneo",
                "price", -50,
                "userId", 5
        );

        mockMvc.perform(post("/orders")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(body)))
                .andExpect(status().isBadRequest());
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void createOrderWithoutNameReturnsBadRequest() throws Exception {

        Map<String, Object> body = Map.of(
                "price", 120,
                "userId", 3
        );

        mockMvc.perform(post("/orders")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(body)))
                .andExpect(status().isBadRequest());
    }

    // --------------------
    // GET BY ID
    // --------------------

    @Test
    @WithMockUser(roles = "ADMIN")
    void getExistingOrderByIdReturnsOrder() throws Exception {

        var response = mockMvc.perform(post("/orders")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(
                                mapper.writeValueAsString(
                                        Map.of("name", "Pedido 1", "price", 200, "userId", 15)
                                )
                        ))
                .andExpect(status().isCreated())
                .andReturn();

        String json = response.getResponse().getContentAsString();
        long id = Long.parseLong(json.replaceAll(".*\"id\":(\\d+).*", "$1"));

        mockMvc.perform(get("/orders/" + id))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Pedido 1"))
                .andExpect(jsonPath("$.price").value(200))
                .andExpect(jsonPath("$.status").value("PENDING"))
                .andExpect(jsonPath("$.userId").value(15));
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void getNonexistentOrderReturnsNotFound() throws Exception {
        mockMvc.perform(get("/orders/99999"))
                .andExpect(status().isNotFound());
    }

    // --------------------
    // UPDATE
    // --------------------

    @Test
    @WithMockUser(roles = "ADMIN")
    void updateOrderStatusReturnsUpdatedOrder() throws Exception {

        var response = mockMvc.perform(post("/orders")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(
                                mapper.writeValueAsString(
                                        Map.of("name", "Pedido para Update", "price", 150, "userId", 20)
                                )
                        ))
                .andExpect(status().isCreated())
                .andReturn();

        String json = response.getResponse().getContentAsString();
        long id = Long.parseLong(json.replaceAll(".*\"id\":(\\d+).*", "$1"));

        mockMvc.perform(patch("/orders/" + id)
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(Map.of("status", "PROCESSING"))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("PROCESSING"))
                .andExpect(jsonPath("$.userId").value(20));
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void updateOrderWithNegativePriceReturnsBadRequest() throws Exception {

        var response = mockMvc.perform(post("/orders")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(
                                mapper.writeValueAsString(
                                        Map.of("name", "Pedido Precio Negativo", "price", 100, "userId", 5)
                                )
                        ))
                .andExpect(status().isCreated())
                .andReturn();

        String json = response.getResponse().getContentAsString();
        long id = Long.parseLong(json.replaceAll(".*\"id\":(\\d+).*", "$1"));

        mockMvc.perform(patch("/orders/" + id)
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(Map.of("price", -10))))
                .andExpect(status().isBadRequest());
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void updateNonExistentOrderReturnsNotFound() throws Exception {
        mockMvc.perform(patch("/orders/99999")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(Map.of("status", "COMPLETED"))))
                .andExpect(status().isNotFound());
    }

    // --------------------
    // DELETE
    // --------------------

    @Test
    @WithMockUser(roles = "ADMIN")
    void deleteExistingOrderReturnsNoContent() throws Exception {

        var response = mockMvc.perform(post("/orders")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(
                                mapper.writeValueAsString(
                                        Map.of("name", "Pedido a Borrar", "price", 99, "userId", 7)
                                )
                        ))
                .andExpect(status().isCreated())
                .andReturn();

        String json = response.getResponse().getContentAsString();
        long id = Long.parseLong(json.replaceAll(".*\"id\":(\\d+).*", "$1"));

        mockMvc.perform(delete("/orders/" + id).with(csrf()))
                .andExpect(status().isOk());
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void deleteNonExistentOrderReturnsNotFound() throws Exception {
        mockMvc.perform(delete("/orders/99999").with(csrf()))
                .andExpect(status().isNotFound());
    }

    // --------------------
    // SEARCH
    // --------------------

    @Test
    @WithMockUser(roles = "ADMIN")
    void searchOrdersByNameReturnsMatchingResults() throws Exception {

        mockMvc.perform(post("/orders")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(
                                mapper.writeValueAsString(
                                        Map.of("name", "Pizza Grande", "price", 500, "userId", 3)
                                )
                        ))
                .andExpect(status().isCreated());

        mockMvc.perform(post("/orders")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(
                                mapper.writeValueAsString(
                                        Map.of("name", "Pizza Chica", "price", 300, "userId", 3)
                                )
                        ))
                .andExpect(status().isCreated());

        mockMvc.perform(get("/orders?name=Pizza"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(greaterThanOrEqualTo(2))))
                .andExpect(jsonPath("$[*].name", everyItem(containsString("Pizza"))));
    }
}
