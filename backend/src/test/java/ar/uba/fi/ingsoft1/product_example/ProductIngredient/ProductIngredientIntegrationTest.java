package ar.uba.fi.ingsoft1.product_example.ProductIngredient;

import ar.uba.fi.ingsoft1.product_example.ingredients.Ingredient;
import ar.uba.fi.ingsoft1.product_example.ingredients.IngredientRepository;
import ar.uba.fi.ingsoft1.product_example.products.Product;
import ar.uba.fi.ingsoft1.product_example.products.ProductRepository;
import ar.uba.fi.ingsoft1.product_example.products.ProductType;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;

import java.util.HashSet;
import java.util.List;

import static org.hamcrest.Matchers.*;
import static org.junit.jupiter.api.Assertions.*;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultHandlers.print;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class ProductIngredientIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private IngredientRepository ingredientRepository;

    @Autowired
    private ProductIngredientRepository productIngredientRepository;

    private Product product;
    private Ingredient ingredient;

    private final ObjectMapper mapper = new ObjectMapper();


    @BeforeEach
    void setup() {
        // 🔹 Limpiar BDD
        productIngredientRepository.deleteAll();
        productRepository.deleteAll();
        ingredientRepository.deleteAll();

        // 🔹 Crear entidades base
        product = productRepository.save(new Product(
                "Pizza",
                10,
                "",
                "Napolitana",
                20.0,
                ProductType.PREPARED,
                ""
        ));
        ingredient = ingredientRepository.save(new Ingredient(null, "Tomate", 20, new HashSet<>()));
    }

    // 🔸 CREATE básico
    @Test
    @WithMockUser
    void createAndRetrieveProductIngredient() throws Exception {
        mockMvc.perform(post("/products-ingredients")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"quantity":0.3,"productId":%d,"ingredientId":%d}
                                """.formatted(product.getId(), ingredient.getId())))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.productId").value(product.getId()))
                .andExpect(jsonPath("$.ingredientId").value(ingredient.getId()))
                .andExpect(jsonPath("$.quantity").value(0.3));

        // Verificar por GET
        mockMvc.perform(get("/products-ingredients/by-product/" + product.getId()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].ingredientId").value(ingredient.getId()))
                .andExpect(jsonPath("$[0].quantity").value(0.3));
    }

    // 🔸 CREATE con cantidad negativa (error 400)
    @Test
    @WithMockUser
    void createWithNegativeQuantityReturnsBadRequest() throws Exception {
        mockMvc.perform(post("/products-ingredients")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"quantity":-2.5,"productId":%d,"ingredientId":%d}
                                """.formatted(product.getId(), ingredient.getId())))
                .andExpect(status().isBadRequest());
    }

    // 🔸 CREATE con IDs inexistentes (error 500 o 404 dependiendo del manejo)
    @Test
    @WithMockUser
    void createWithInvalidIdsReturnsError() throws Exception {
        mockMvc.perform(post("/products-ingredients")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"quantity":1.0,"productId":9999,"ingredientId":9999}
                                """))
                .andExpect(status().is4xxClientError());
    }

    // 🔸 GET por ingrediente
    @Test
    @WithMockUser
    void getByIngredientIdWorks() throws Exception {
        // Crear relación
        productIngredientRepository.save(new ProductIngredient(
                new ProductIngredientPK(product.getId(), ingredient.getId()),
                product, ingredient, 0.5
        ));

        mockMvc.perform(get("/products-ingredients/by-ingredient/" + ingredient.getId()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].productId").value(product.getId()))
                .andExpect(jsonPath("$[0].quantity").value(0.5));
    }

    // 🔸 GET por IDs combinados
    @Test
    @WithMockUser
    void getByIdsReturnsCorrectRelation() throws Exception {
        productIngredientRepository.save(new ProductIngredient(
                new ProductIngredientPK(product.getId(), ingredient.getId()),
                product, ingredient, 2.0
        ));

        mockMvc.perform(get("/products-ingredients/" + product.getId() + "/" + ingredient.getId()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.quantity").value(2.0));
    }

    // 🔸 GET inexistente (404)
    @Test
    @WithMockUser
    void getNonexistentProductIngredientReturnsNotFound() throws Exception {
        mockMvc.perform(get("/products-ingredients/9999/9999"))
                .andExpect(status().isNotFound());
    }

    // 🔸 UPDATE cantidad válida
    @Test
    @WithMockUser
    void updateProductIngredientWorks() throws Exception {
        productIngredientRepository.save(new ProductIngredient(
                new ProductIngredientPK(product.getId(), ingredient.getId()),
                product, ingredient, 1.0
        ));

        var body = java.util.Map.of("quantity", 2.5);

        mockMvc.perform(patch("/products-ingredients/" + product.getId() + "/" + ingredient.getId())
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(body)))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.quantity").value(2.5));
    }

    // 🔸 UPDATE cantidad negativa (400)
    @Test
    @WithMockUser
    void updateWithNegativeQuantityReturnsBadRequest() throws Exception {
        productIngredientRepository.save(new ProductIngredient(
                new ProductIngredientPK(product.getId(), ingredient.getId()),
                product, ingredient, 1.0
        ));

        var body = java.util.Map.of("quantity", -10);

        mockMvc.perform(patch("/products-ingredients/" + product.getId() + "/" + ingredient.getId())
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(body)))
                .andDo(print())
                .andExpect(status().isBadRequest());
    }

    // 🔸 DELETE existente
    @Test
    @WithMockUser
    void deleteExistingProductIngredientRemovesIt() throws Exception {
        productIngredientRepository.save(new ProductIngredient(
                new ProductIngredientPK(product.getId(), ingredient.getId()),
                product, ingredient, 0.8
        ));

        mockMvc.perform(delete("/products-ingredients/" + product.getId() + "/" + ingredient.getId())
                        .with(csrf()))
                .andExpect(status().isNoContent());

        assertTrue(productIngredientRepository.findAll().isEmpty());
    }

    // 🔸 DELETE inexistente (404)
    @Test
    @WithMockUser
    void deleteNonexistentProductIngredientReturnsNotFound() throws Exception {
        mockMvc.perform(delete("/products-ingredients/9999/9999").with(csrf()))
                .andExpect(status().isNotFound());
    }

    // 🔸 BATCH creación válida
    @Test
    @WithMockUser
    void createBatchWorks() throws Exception {
        var ing2 = ingredientRepository.save(new Ingredient(null, "Queso", 50, new HashSet<>()));

        String json = """
                {
                  "productId": %d,
                  "ingredients": [
                    {"ingredientId": %d, "quantity": 1.5},
                    {"ingredientId": %d, "quantity": 2.0}
                  ]
                }
                """.formatted(product.getId(), ingredient.getId(), ing2.getId());

        mockMvc.perform(post("/products-ingredients/batch")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$", hasSize(2)))
                .andExpect(jsonPath("$[0].ingredientId", anyOf(is(ingredient.getId().intValue()), is(ing2.getId().intValue()))));
    }

    // 🔸 BATCH con cantidad negativa (400)
    @Test
    @WithMockUser
    void createBatchWithInvalidQuantityReturnsBadRequest() throws Exception {
        String json = """
                {
                  "productId": %d,
                  "ingredients": [
                    {"ingredientId": %d, "quantity": -1.0}
                  ]
                }
                """.formatted(product.getId(), ingredient.getId());

        mockMvc.perform(post("/products-ingredients/batch")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json))
                .andExpect(status().isBadRequest());
    }

    // 🔸 BATCH con lista vacía (400)
    @Test
    @WithMockUser
    void createBatchWithEmptyListReturnsBadRequest() throws Exception {
        String json = """
                {
                  "productId": %d,
                  "ingredients": []
                }
                """.formatted(product.getId());

        mockMvc.perform(post("/products-ingredients/batch")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json))
                .andExpect(status().isBadRequest());
    }
}
