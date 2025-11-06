package ar.uba.fi.ingsoft1.product_example.combo;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.util.Optional;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
@AutoConfigureMockMvc
class ComboIntegrationTest {

    @Autowired
    private ComboService comboService;

    @Autowired
    private MockMvc mockMvc;

    @Test
    @WithMockUser(username = "user")
    void getAllReturnsCreatedCombo() throws Exception {
        comboService.createCombo(new ComboCreateDTO("Combo Test", "Desc", 100.0, null, null));

        mockMvc.perform(get("/combos").contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].name").value("Combo Test"))
                .andExpect(jsonPath("$[0].price").value(100));
    }

    @Test
    void getReturnsLatestUpdate() throws Exception {
        var id = comboService.createCombo(new ComboCreateDTO("First", "Desc", 100.0, null, null)).id();
        comboService.updateCombo(id, new ComboUpdateDTO(Optional.of("Updated"), Optional.of("New Desc"),
                Optional.of(150.0), Optional.empty(), Optional.empty()));

        var response = comboService.getComboById(id);
        assertEquals("Updated", response.orElseThrow().name());
        assertEquals(150, response.orElseThrow().price());
    }
}
