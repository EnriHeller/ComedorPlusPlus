package ar.uba.fi.ingsoft1.product_example.products;

import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class ProductIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private ObjectMapper objectMapper;

    @BeforeEach
    void clearDatabase() {
        productRepository.deleteAll();
    }

    private ProductCreateDTO createSampleProductDTO() {
        return new ProductCreateDTO(
                "Pizza",
                10,
                "base64photo",
                "Rica pizza de muzzarella",
                1500.0,
                ProductType.READY,
                "http://example.com/pizza.jpg"
        );
    }

    // ---------- POST /products ----------
    @Test
    void createProduct_successful() throws Exception {
        var dto = createSampleProductDTO();

        mockMvc.perform(post("/products")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(dto)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.name", is("Pizza")))
                .andExpect(jsonPath("$.price", is(1500.0)))
                .andExpect(jsonPath("$.stock", is(10)));
    }

    @Test
    void createProduct_invalidPrice_shouldFail() throws Exception {
        var dto = new ProductCreateDTO("Pan", 10, "", "desc", -50.0, ProductType.READY, null);

        mockMvc.perform(post("/products")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(dto)))
                .andExpect(status().isBadRequest());
    }

    @Test
    void createProduct_invalidStock_shouldFail() throws Exception {
        var dto = new ProductCreateDTO("Empanada", -2, "", "desc", 100.0, ProductType.PREPARED, null);

        mockMvc.perform(post("/products")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(dto)))
                .andExpect(status().isBadRequest());
    }

    // ---------- GET /products ----------
    @Test
    void getAllProducts_returnsList() throws Exception {
        productRepository.save(createSampleProductDTO().asProduct());

        mockMvc.perform(get("/products"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].name", is("Pizza")));
    }

    @Test
    void getProductById_found() throws Exception {
        var saved = productRepository.save(createSampleProductDTO().asProduct());

        mockMvc.perform(get("/products/{id}", saved.getId()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name", is("Pizza")))
                .andExpect(jsonPath("$.price", is(1500.0)));
    }

    @Test
    void getProductById_notFound() throws Exception {
        mockMvc.perform(get("/products/{id}", 999L))
                .andExpect(status().isNotFound());
    }

    // ---------- PATCH /products/{id} ----------
    @Test
    void updateProduct_successful() throws Exception {
        var saved = productRepository.save(createSampleProductDTO().asProduct());

        var update = new ProductUpdateDTO(
                java.util.Optional.of("Pizza Especial"),
                java.util.Optional.of(20),
                java.util.Optional.empty(),
                java.util.Optional.of("Pizza con jamón"),
                java.util.Optional.of(1800.0),
                java.util.Optional.empty(),
                java.util.Optional.empty()
        );

        mockMvc.perform(patch("/products/{id}", saved.getId())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(update)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name", is("Pizza Especial")))
                .andExpect(jsonPath("$.stock", is(20)))
                .andExpect(jsonPath("$.price", is(1800.0)));
    }

    @Test
    void updateProduct_withNegativePrice_shouldFail() throws Exception {
        var saved = productRepository.save(createSampleProductDTO().asProduct());

        var update = new ProductUpdateDTO(
                java.util.Optional.empty(),
                java.util.Optional.empty(),
                java.util.Optional.empty(),
                java.util.Optional.empty(),
                java.util.Optional.of(-100.0),
                java.util.Optional.empty(),
                java.util.Optional.empty()
        );

        mockMvc.perform(patch("/products/{id}", saved.getId())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(update)))
                .andExpect(status().isBadRequest());
    }

    @Test
    void updateProduct_notFound_shouldReturnEmpty() throws Exception {
        var update = new ProductUpdateDTO(
                java.util.Optional.of("Pizza Nueva"),
                java.util.Optional.of(10),
                java.util.Optional.empty(),
                java.util.Optional.empty(),
                java.util.Optional.empty(),
                java.util.Optional.empty(),
                java.util.Optional.empty()
        );

        mockMvc.perform(patch("/products/{id}", 999L)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(update)))
                .andExpect(status().isOk())
                .andExpect(content().string("")); // Optional vacío
    }

    // ---------- DELETE /products/{id} ----------
    @Test
    void deleteProduct_successful() throws Exception {
        var saved = productRepository.save(createSampleProductDTO().asProduct());

        mockMvc.perform(delete("/products/{id}", saved.getId()))
                .andExpect(status().isOk());

        mockMvc.perform(get("/products/{id}", saved.getId()))
                .andExpect(status().isNotFound());
    }

    @Test
    void deleteProduct_notFound_shouldReturnError() throws Exception {
        mockMvc.perform(delete("/products/{id}", 999L))
                .andExpect(status().isNotFound());
    }

    // ---------- GET /products con filtros ----------
    @Test
    void getProducts_filteredByPrice() throws Exception {
        productRepository.save(new Product("Barata", 10, "", "desc", 100.0, ProductType.READY, null));
        productRepository.save(new Product("Cara", 10, "", "desc", 2000.0, ProductType.READY, null));

        mockMvc.perform(get("/products?minPrice=500&maxPrice=3000"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].name", is("Cara")));
    }

    @Test
    void getProducts_filteredByName() throws Exception {
        productRepository.save(new Product("Coca Cola", 5, "", "desc", 500.0, ProductType.READY, null));
        productRepository.save(new Product("Pepsi", 5, "", "desc", 400.0, ProductType.READY, null));

        mockMvc.perform(get("/products?name=coca"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].name", is("Coca Cola")));
    }
}
