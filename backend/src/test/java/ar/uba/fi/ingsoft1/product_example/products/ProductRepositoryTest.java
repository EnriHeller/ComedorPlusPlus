package ar.uba.fi.ingsoft1.product_example.products;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
class ProductRepositoryTest {

    @Autowired
    private ProductRepository productRepository;

    @Test
    void findByNameContaining() {
        var product1 = productRepository.save(new Product("Product 1", "Description 1", 100));
        productRepository.save(new Product("Product 2", "Description 2", 200));

        var result = productRepository.findByNameContaining("t 1");

        assertEquals(List.of(product1), result);
    }

    @Test
    void findByPriceGreaterThan() {
        productRepository.save(new Product("Cheap", "Low price", 50));
        var expensive = productRepository.save(new Product("Expensive", "High price", 200));

        var result = productRepository.findByPriceGreaterThan(100);

        assertEquals(1, result.size());
        assertEquals(expensive.getName(), result.get(0).getName());
    }

    @Test
    void findByPriceBetween() {
        var p1 = productRepository.save(new Product("Mid", "Between range", 150));
        productRepository.save(new Product("Low", "Too low", 50));
        productRepository.save(new Product("High", "Too high", 400));

        var result = productRepository.findByPriceBetween(100, 200);

        assertEquals(1, result.size());
        assertEquals(p1.getName(), result.get(0).getName());
    }
}
