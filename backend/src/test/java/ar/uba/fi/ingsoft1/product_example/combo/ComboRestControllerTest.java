package ar.uba.fi.ingsoft1.product_example.combo;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.util.List;
import java.util.Optional;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import ar.uba.fi.ingsoft1.product_example.config.security.JwtService;
import ar.uba.fi.ingsoft1.product_example.config.security.SecurityConfig;

@WebMvcTest(controllers = ComboRestController.class)
@Import({SecurityConfig.class, JwtService.class})
class ComboRestControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private ComboService comboService;

    @Test
    @WithMockUser
    void getComboByIdReturnsOk() throws Exception {
        var dto = new ComboDTO(1L, "Combo 1", "Desc", 100.0, null, null);
        when(comboService.getComboById(1L)).thenReturn(Optional.of(dto));

        mockMvc.perform(get("/combos/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Combo 1"))
                .andExpect(jsonPath("$.price").value(100));
    }

    @Test
    @WithMockUser(roles = {"ADMIN"})
    void createComboSuccessfully() throws Exception {
        var dto = new ComboDTO(1L, "Combo A", "Desc", 150.0, null, null);
        when(comboService.createCombo(any())).thenReturn(dto);

        mockMvc.perform(post("/combos")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                            {
                              "name": "Combo A",
                              "description": "Desc",
                              "price": 150
                            }
                        """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.name").value("Combo A"))
                .andExpect(jsonPath("$.price").value(150));
    }

    @Test
    @WithMockUser
    void getCombosByNameReturnsList() throws Exception {
        when(comboService.getCombosByFilter(any(ComboSearchDTO.class)))
                .thenReturn(List.of(
                        new ComboDTO(1L, "Super Combo", "Desc", 200.0, null, null)
                ));


        mockMvc.perform(get("/combos?name=Super"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].name").value("Super Combo"));
    }

    @Test
    @WithMockUser
    void getCombosByLessPriceWorks() throws Exception {
        when(comboService.getCombosByFilter(any(ComboSearchDTO.class)))
                .thenReturn(List.of(
                        new ComboDTO(1L, "Cheap Combo", "Desc", 50.0, null, null)
                ));


        mockMvc.perform(get("/combos?max-price=100"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].price").value(50));
    }

    @Test
    @WithMockUser(roles = {"ADMIN"})
    void createComboWithInvalidJsonReturnsBadRequest() throws Exception {
        mockMvc.perform(post("/combos")
                        .content("{")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isBadRequest());
    }

    @Test
    @WithMockUser(roles = {"ADMIN"})
    void createComboWithNegativePriceReturnsBadRequest() throws Exception {
        mockMvc.perform(post("/combos")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                        {
                          "name": "Combo inválido",
                          "description": "precio negativo",
                          "price": -50
                        }
                    """))
                .andExpect(status().isBadRequest());
    }

    @Test
    @WithMockUser(roles = {"ADMIN"})
    void createComboWithEmptyNameReturnsBadRequest() throws Exception {
        mockMvc.perform(post("/combos")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                        {
                          "name": "",
                          "description": "sin nombre",
                          "price": 100
                        }
                    """))
                .andExpect(status().isBadRequest());
    }

    @Test
    @WithMockUser
    void getNonExistentComboReturnsNotFound() throws Exception {
        when(comboService.getComboById(999L)).thenReturn(Optional.empty());

        mockMvc.perform(get("/combos/999"))
                .andExpect(status().isNotFound());
    }

}
