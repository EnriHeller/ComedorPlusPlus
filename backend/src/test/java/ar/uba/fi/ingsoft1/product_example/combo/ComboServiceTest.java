//package ar.uba.fi.ingsoft1.product_example.combo;
//
//import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
//import org.junit.jupiter.api.BeforeEach;
//import org.junit.jupiter.api.Test;
//
//import java.util.List;
//import java.util.Optional;
//import java.util.Set;
//
//import static org.junit.jupiter.api.Assertions.*;
//import static org.mockito.ArgumentMatchers.any;
//import static org.mockito.Mockito.*;
//
//class ComboServiceTest {
//
//    private ComboRepository comboRepository;
//    private ComboService comboService;
//
//    @BeforeEach
//    void setup() {
//        comboRepository = mock(ComboRepository.class);
//        comboService = new ComboService(comboRepository);
//    }
//
//    @Test
//    void createComboSavesAndReturnsDTO() {
//        var combo = new Combo(1L, "Combo 1", "Desc", 100, Set.of(), Set.of());
//        when(comboRepository.save(any(Combo.class))).thenReturn(combo);
//
//        var dto = comboService.createCombo(new ComboCreateDTO("Combo 1", "Desc", 100));
//
//        verify(comboRepository).save(any(Combo.class));
//        assertEquals("Combo 1", dto.name());
//        assertEquals(100, dto.price());
//    }
//
//    @Test
//    void getComboByIdReturnsDTO() {
//        var combo = new Combo(1L, "Combo A", "Desc", 200, Set.of(), Set.of());
//        when(comboRepository.findById(1L)).thenReturn(Optional.of(combo));
//
//        var result = comboService.getComboById(1L);
//
//        assertTrue(result.isPresent());
//        assertEquals("Combo A", result.get().name());
//    }
//
//    @Test
//    void updateComboChangesValues() {
//        var combo = new Combo(1L, "Old", "Desc", 100, Set.of(), Set.of());
//        when(comboRepository.findById(1L)).thenReturn(Optional.of(combo));
//        when(comboRepository.save(any(Combo.class))).thenReturn(combo);
//
//        var update = new ComboUpdateDTO(Optional.of("New"), Optional.of("Updated"), Optional.of(150));
//        var result = comboService.updateCombo(1L, update);
//
//        assertTrue(result.isPresent());
//        assertEquals("New", result.get().name());
//        assertEquals(150, result.get().price());
//    }
//
//    @Test
//    void deleteComboThrowsIfNotFound() {
//        when(comboRepository.existsById(1L)).thenReturn(false);
//        assertThrows(ItemNotFoundException.class, () -> comboService.deleteCombo(1L));
//    }
//
//    @Test
//    void getCombosByNameReturnsFilteredList() {
//        var combo = new Combo(1L, "Super Combo", "Desc", 300, Set.of(), Set.of());
//        when(comboRepository.findByNameContaining("Super")).thenReturn(List.of(combo));
//
//        var result = comboService.getCombosByName(new ComboSearchDTO(Optional.of("Super")));
//
//        assertEquals(1, result.size());
//        assertEquals("Super Combo", result.get(0).name());
//    }
//
//    @Test
//    void getCombosByPriceFiltersWork() {
//        var combo = new Combo(1L, "Combo Barato", "Desc", 50, Set.of(), Set.of());
//        when(comboRepository.findByPriceLessThan(100)).thenReturn(List.of(combo));
//
//        var result = comboService.getCombosByPriceLessThan(100);
//
//        assertEquals(1, result.size());
//        assertEquals("Combo Barato", result.get(0).name());
//    }
//}
