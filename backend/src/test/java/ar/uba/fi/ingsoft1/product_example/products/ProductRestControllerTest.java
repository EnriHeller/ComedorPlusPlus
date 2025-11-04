package ar.uba.fi.ingsoft1.product_example.products;

import ar.uba.fi.ingsoft1.product_example.config.security.JwtService;
import ar.uba.fi.ingsoft1.product_example.config.security.SecurityConfig;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.security.access.method.P;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Optional;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(controllers = ProductRestController.class)
@Import({SecurityConfig.class, JwtService.class})
class ProductRestControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private ProductService productService;

//    @Test
//    @WithMockUser
//    void getExistingProductById() throws Exception {
//        final long id = 1;
//        final String name = "Name";
//        final String description = "Description";
//        final double price = 120.0;
//
//        var dto = new ProductDTO(id, name, 10, "", description, price, ProductType.PREPARED, "");
//        when(productService.getProductById(id)).thenReturn(Optional.of(dto));
//
//        var request = get("/products/" + id).contentType(MediaType.APPLICATION_JSON);
//
//        mockMvc.perform(request).andExpectAll(status().isOk(), jsonPath("$.id").value(id),
//                jsonPath("$.name").value(name), jsonPath("$.description").value(description),
//                jsonPath("$.price").value(price));
//    }
//
//    @Test
//    @WithMockUser
//    void getAbsentProductById() throws Exception {
//        final long id = 1;
//
//        when(productService.getProductById(id)).thenReturn(Optional.empty());
//
//        var request = get("/products/" + id).contentType(MediaType.APPLICATION_JSON);
//
//        mockMvc.perform(request).andExpect(status().isNotFound());
//    }
//
//    @Test
//    @WithMockUser(roles = {"ADMIN"})
//    void createProductSuccessfully() throws Exception {
//        var newProduct = new ProductCreateDTO("Name", 10, "", "Description", 120.0, ProductType.PREPARED, "");
//        var resultProduct = new ProductDTO(1L, "Name", 10 , "","Description", 120.0, ProductType.PREPARED, "");
//        when(productService.createProduct(newProduct)).thenReturn(resultProduct);
//
//        var request = post("/products").content("{\"name\":\"Name\",\"description\":\"Description\",\"price\":120}")
//                .contentType(MediaType.APPLICATION_JSON);
//
//        mockMvc.perform(request).andExpectAll(status().isCreated(), jsonPath("$.id").value(resultProduct.id()),
//                jsonPath("$.name").value(resultProduct.name()),
//                jsonPath("$.description").value(resultProduct.description()),
//                jsonPath("$.price").value(resultProduct.price()));
//    }
//
//    @Test
//    @WithMockUser
//    void createProductWithRegularUser() throws Exception {
//        var request = post("/products").content("{\"name\":\"Name\",\"description\":\"Description\",\"price\":120}")
//                .contentType(MediaType.APPLICATION_JSON);
//
//        mockMvc.perform(request).andExpect(status().isForbidden());
//    }
//
//    @Test
//    @WithMockUser(roles = {"ADMIN"})
//    void createProductWithMalformedJson() throws Exception {
//        var request = post("/products").content("{").contentType(MediaType.APPLICATION_JSON);
//
//        mockMvc.perform(request).andExpect(status().isBadRequest());
//    }
//
//    @Test
//    @WithMockUser(roles = {"ADMIN"})
//    void createProductWithBadJson() throws Exception {
//        var request = post("/products").content("{\"error\":1}").contentType(MediaType.APPLICATION_JSON);
//
//        mockMvc.perform(request).andExpect(status().isBadRequest());
//    }
}
