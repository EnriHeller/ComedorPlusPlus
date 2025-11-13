package ar.uba.fi.ingsoft1.product_example.ProductIngredient;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.util.HashSet;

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

import ar.uba.fi.ingsoft1.product_example.ingredients.Ingredient;
import ar.uba.fi.ingsoft1.product_example.ingredients.IngredientRepository;
import ar.uba.fi.ingsoft1.product_example.products.Product;
import ar.uba.fi.ingsoft1.product_example.products.ProductRepository;
import ar.uba.fi.ingsoft1.product_example.products.ProductType;

@SpringBootTest
@AutoConfigureMockMvc
class ProductIngredientIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private IngredientRepository ingredientRepository;

    @MockitoBean
    private JavaMailSender javaMailSender;

    private Product product;
    private Ingredient ingredient;

    @BeforeEach
    void setup() {

        product = productRepository.save(
                new Product(
                        "Pizza",
                        10,
                        "",
                        "Napolitana",
                        20.0,
                        ProductType.PREPARED,
                        ""));
        ingredient = ingredientRepository.save(new Ingredient(null, "Tomate", 20, new HashSet<>()));
    }

    @Test
    @WithMockUser
    void createAndRetrieveProductIngredient() throws Exception {
        // Crear relación
        mockMvc.perform(post("/products-ingredients").contentType(MediaType.APPLICATION_JSON).content(
                "{\"quantity\":3,\"productId\":" + product.getId() + ",\"ingredientId\":" + ingredient.getId() + "}"))
                .andExpect(status().isCreated()).andExpect(jsonPath("$.productId").value(product.getId()))
                .andExpect(jsonPath("$.ingredientId").value(ingredient.getId()))
                .andExpect(jsonPath("$.quantity").value(3));

        // Consultar relación por producto
        mockMvc.perform(get("/products-ingredients/by-product/" + product.getId())).andExpect(status().isOk())
                .andExpect(jsonPath("$[0].ingredientId").value(ingredient.getId()))
                .andExpect(jsonPath("$[0].quantity").value(3));
    }
}
