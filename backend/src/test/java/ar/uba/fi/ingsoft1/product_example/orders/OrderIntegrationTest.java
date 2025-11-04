package ar.uba.fi.ingsoft1.product_example.orders;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class OrderIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private JavaMailSender javaMailSender;

//    @Test
//    @WithMockUser(roles = {"ADMIN"}) // Privilegios de Admin
//    void createAndUpdateOrderStatus() throws Exception {
//        // Crear pedido
//        var response = mockMvc
//                .perform(post("/orders").contentType(MediaType.APPLICATION_JSON)
//                        .content("{\"name\":\"Pedido Integracion\",\"price\":100}"))
//                .andExpect(status().isCreated()).andExpect(jsonPath("$.status").value("PENDING")).andReturn();
//
//        // Obtener ID creado
//        String json = response.getResponse().getContentAsString();
//        long id = Long.parseLong(json.replaceAll(".*\"id\":(\\d+).*", "$1"));
//
//        // Cambiar estado a PROCESSING
//        mockMvc.perform(
//                patch("/orders/" + id).contentType(MediaType.APPLICATION_JSON).content("{\"status\":\"PROCESSING\"}"))
//                .andExpect(status().isOk()).andExpect(jsonPath("$.status").value("PROCESSING"));
//
//        // Verificar GET devuelve el estado actualizado
//        mockMvc.perform(get("/orders/" + id)).andExpect(status().isOk())
//                .andExpect(jsonPath("$.status").value("PROCESSING"));
//    }
}
