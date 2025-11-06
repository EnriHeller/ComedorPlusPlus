package ar.uba.fi.ingsoft1.product_example.products;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.util.Optional;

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

@SpringBootTest
@AutoConfigureMockMvc
class ProductIntegrationTest {

    @Autowired
    private ProductService productService;

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private JavaMailSender javaMailSender;

    @BeforeEach
    void setup() {
        // No necesita datos previos, cada test crea lo que usa
    }

    @Test
    @WithMockUser(username = "user")
    void getAllReturnsCreatedProduct() throws Exception {
        var name = "Name";
        var description = "Description";
        var price = 100.0;

        productService.createProduct(new ProductCreateDTO(name, 10, "", description, price, ProductType.PREPARED, ""));

        var request = get("/products").contentType(MediaType.APPLICATION_JSON);
        mockMvc.perform(request).andExpectAll(status().isOk(), jsonPath("$[0].id").isNumber(),
                jsonPath("$[0].name").value(name), jsonPath("$[0].description").value(description),
                jsonPath("$[0].price").value(price));
    }

    @Test
    void getReturnsLatestUpdate() throws Exception {
        var name1 = "First Name";
        var name2 = "Second Name";
        var description = "Description";
        var price = 150.0;

        var id = productService
                .createProduct(new ProductCreateDTO(name1, 10, "", description, price, ProductType.PREPARED, "")).id();

        productService.updateProduct(id,
                new ProductUpdateDTO(Optional.of(name2), Optional.empty(), Optional.empty(), Optional.empty(),
                        Optional.of(price), Optional.empty(), Optional.empty()));

        var response = productService.getProductById(id);

        assertEquals(name2, response.orElseThrow().name());
        assertEquals(description, response.orElseThrow().description());
        assertEquals(price, response.orElseThrow().price());
    }
}
