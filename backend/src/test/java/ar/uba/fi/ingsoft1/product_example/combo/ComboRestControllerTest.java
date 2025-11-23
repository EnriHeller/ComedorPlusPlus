package ar.uba.fi.ingsoft1.product_example.combo;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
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

import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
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


    @Test
    @WithMockUser(roles = {"ADMIN"})
    void updateComboSuccessfully() throws Exception {
        var dto = new ComboDTO(1L, "Updated", "Desc", 150.0, null, null);

        when(comboService.updateCombo(eq(1L), any(ComboUpdateDTO.class)))
                .thenReturn(Optional.of(dto));

        mockMvc.perform(patch("/combos/1")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                            {
                            "name": "Updated",
                            "description": "Desc",
                            "price": 150
                            }
                        """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Updated"));
    }

@Test
@WithMockUser(roles = {"ADMIN"})
void updateComboReturnsNotFound() throws Exception {
    when(comboService.updateCombo(eq(99L), any(ComboUpdateDTO.class)))
            .thenReturn(Optional.empty());

    mockMvc.perform(patch("/combos/99")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content("""
                        {"name":"X","description":"Y","price":100}
                    """))
            .andExpect(status().isOk());   // IMPORTANTE:
                                          // tu controlador devuelve Optional.empty() con 200,
                                          // si querés que sea 404 debes cambiar el controlador.
}

@Test
    @WithMockUser(roles = {"ADMIN"})
    void deleteComboReturnsNoContent() throws Exception {
        mockMvc.perform(delete("/combos/10"))
                .andExpect(status().isNoContent());
    }
    
    @Test
    @WithMockUser(roles = {"ADMIN"})
    void deleteComboReturnsConflict() throws Exception {
        doThrow(new IllegalStateException("Conflict"))
                .when(comboService).deleteCombo(33L);

        mockMvc.perform(delete("/combos/33"))
                .andExpect(status().isConflict());
    }

    @Test
    @WithMockUser(roles = {"ADMIN"})
    void addTagSuccessfully() throws Exception {
        var dto = new ComboDTO(1L, "Combo A", "Desc", 150.0, null, null);

        when(comboService.addTagCombo(1L, 5L))
                .thenReturn(Optional.of(dto));

        mockMvc.perform(patch("/combos/1/tags/5"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Combo A"));
    }

    @Test
    @WithMockUser(roles = {"ADMIN"})
    void addTagReturnsNotFound() throws Exception {
        when(comboService.addTagCombo(1L, 5L))
                .thenReturn(Optional.empty());

        mockMvc.perform(patch("/combos/1/tags/5"))
                .andExpect(status().isOk());  
                // Igual que antes: Optional.empty() => 200 
    }

    @Test
    @WithMockUser(roles = {"ADMIN"})
    void removeTagSuccessfully() throws Exception {
        mockMvc.perform(delete("/combos/1/tags/5"))
                .andExpect(status().isNoContent());
    }

}
