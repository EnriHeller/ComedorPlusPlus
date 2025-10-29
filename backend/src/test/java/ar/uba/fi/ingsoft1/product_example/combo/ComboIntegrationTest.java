//package ar.uba.fi.ingsoft1.product_example.combo;
//
//import org.junit.jupiter.api.Test;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
//import org.springframework.boot.test.context.SpringBootTest;
//import org.springframework.http.MediaType;
//import org.springframework.security.test.context.support.WithMockUser;
//import org.springframework.test.web.servlet.MockMvc;
//
//import java.util.Optional;
//
//import static org.junit.jupiter.api.Assertions.assertEquals;
//import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
//import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
//
//@SpringBootTest
//@AutoConfigureMockMvc
//class ComboIntegrationTest {
//
//    @Autowired
//    private ComboService comboService;
//
//    @Autowired
//    private MockMvc mockMvc;
//
//    @Test
//    @WithMockUser(username = "user")
//    void getAllReturnsCreatedCombo() throws Exception {
//        comboService.createCombo(new ComboCreateDTO("Combo Test", "Desc", 100));
//
//        mockMvc.perform(get("/combos").contentType(MediaType.APPLICATION_JSON))
//                .andExpect(status().isOk())
//                .andExpect(jsonPath("$[0].name").value("Combo Test"))
//                .andExpect(jsonPath("$[0].price").value(100));
//    }
//
//    @Test
//    void getReturnsLatestUpdate() {
//        var id = comboService.createCombo(new ComboCreateDTO("First", "Desc", 100)).id();
//        comboService.updateCombo(id, new ComboUpdateDTO(Optional.of("Updated"), Optional.of("New Desc"), Optional.of(150)));
//
//        var response = comboService.getComboById(id);
//        assertEquals("Updated", response.orElseThrow().name());
//        assertEquals(150, response.orElseThrow().price());
//    }
//}
