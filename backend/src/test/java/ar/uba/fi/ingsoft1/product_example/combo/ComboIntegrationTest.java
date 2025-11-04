package ar.uba.fi.ingsoft1.product_example.combo;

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

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class ComboIntegrationTest {

    @Autowired
    private ComboService comboService;

    @Autowired
    private ComboRepository comboRepository;

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private JavaMailSender javaMailSender;

    @BeforeEach
    void setup() {
        comboRepository.deleteAll();
    }

    @Test
    @WithMockUser(username = "user")
    void getAllReturnsCreatedCombo() throws Exception {
        var name = "Combo Test";
        var description = "Un combo delicioso";
        var price = 250.0;

        comboService.createCombo(new ComboCreateDTO(name, description, price, null, null));

        mockMvc.perform(get("/combos").contentType(MediaType.APPLICATION_JSON))
                .andExpectAll(
                        status().isOk(),
                        jsonPath("$[0].id").isNumber(),
                        jsonPath("$[0].name").value(name),
                        jsonPath("$[0].price").value(price)
                );
    }

    @Test
    void updateComboPersistsChanges() {
        var name1 = "Combo Estudiante";
        var name2 = "Combo Universitario";
        var price1 = 200.0;
        var price2 = 300.0;

        var id = comboService.createCombo(
                new ComboCreateDTO(name1, "Económico", price1, null, null)
        ).id();

        comboService.updateCombo(
                id,
                new ComboUpdateDTO(Optional.of(name2), Optional.empty(), Optional.of(price2), Optional.empty(), Optional.empty())
        );

        var response = comboService.getComboById(id);

        assertTrue(response.isPresent());
        assertEquals(name2, response.get().name());
        assertEquals(price2, response.get().price());
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void createInvalidComboReturnsBadRequest() throws Exception {
        var invalidJson = """
            {
              "name": "",
              "description": "Combo inválido",
              "price": -50
            }
            """;

        mockMvc.perform(post("/combos")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(invalidJson))
                .andExpect(status().isBadRequest());
    }

    @Test
    @WithMockUser
    void getComboByIdWorks() throws Exception {
        var dto = comboService.createCombo(
                new ComboCreateDTO("Combo Simple", "Desc", 100.0, null, null)
        );

        mockMvc.perform(get("/combos/" + dto.id())
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(dto.id()))
                .andExpect(jsonPath("$.name").value("Combo Simple"))
                .andExpect(jsonPath("$.price").value(100.0));
    }
}
