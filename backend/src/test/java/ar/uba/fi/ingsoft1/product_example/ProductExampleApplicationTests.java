package ar.uba.fi.ingsoft1.product_example;

import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.test.context.bean.override.mockito.MockitoBean;

@SpringBootTest
class ProductExampleApplicationTests {
    
    @MockitoBean
    private JavaMailSender javaMailSender;


}
