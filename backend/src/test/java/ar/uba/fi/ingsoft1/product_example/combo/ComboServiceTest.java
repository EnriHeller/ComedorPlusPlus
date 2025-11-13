package ar.uba.fi.ingsoft1.product_example.combo;

import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class ComboServiceTest {

    private ComboRepository comboRepository;
    private ar.uba.fi.ingsoft1.product_example.OrderCombo.OrderComboRepository orderComboRepository;
    private ar.uba.fi.ingsoft1.product_example.ComboProduct.ComboProductRepository comboProductRepository;
    private ar.uba.fi.ingsoft1.product_example.tag.TagRepository tagRepository;
    private ComboService comboService;

    @BeforeEach
    void setUp() {
        comboRepository = Mockito.mock(ComboRepository.class);
        orderComboRepository = Mockito.mock(ar.uba.fi.ingsoft1.product_example.OrderCombo.OrderComboRepository.class);
        comboProductRepository = Mockito.mock(ar.uba.fi.ingsoft1.product_example.ComboProduct.ComboProductRepository.class);
        tagRepository = Mockito.mock(ar.uba.fi.ingsoft1.product_example.tag.TagRepository.class);

        comboService = new ComboService(comboRepository, tagRepository, orderComboRepository, comboProductRepository);
    }

    @Test
    void getCombosByFilter_FiltersByNameAndPrice() {
        var combo1 = new Combo("Combo Milanesa", "Desc", 100.0, null, null);
        combo1.setId(1L);

        var combo2 = new Combo("Combo Vegano", "Desc", 300.0, null, null);
        combo2.setId(2L);
        when(comboRepository.findAll()).thenReturn(List.of(combo1, combo2));

        var filter = new ComboSearchDTO("mila", 50.0, 150.0, null);
        var result = comboService.getCombosByFilter(filter);

        assertEquals(1, result.size());
        assertEquals("Combo Milanesa", result.get(0).name());
    }

    @Test
    void createCombo_SavesAndReturnsDto() {
        var create = new ComboCreateDTO("Combo Estudiante", "Económico", 200.0, null, null);
        var saved = create.asCombo();
        saved.setId(5L);
        when(comboRepository.save(any())).thenReturn(saved);

        var dto = comboService.createCombo(create);

        assertEquals(5L, dto.id());
        assertEquals("Combo Estudiante", dto.name());
        verify(comboRepository).save(any());
    }

    @Test
    void updateCombo_UpdatesExistingEntity() throws ItemNotFoundException {
        var existing = new Combo("Combo Día", "Desc", 250.0, null, null);
        existing.setId(1L);
        when(comboRepository.findById(1L)).thenReturn(Optional.of(existing));
        when(comboRepository.save(any())).thenAnswer(i -> i.getArgument(0));

        var update = new ComboUpdateDTO(Optional.of("Combo Noche"), Optional.empty(),
                Optional.of(300.0), Optional.empty(), Optional.empty());
        var result = comboService.updateCombo(1L, update);

        assertTrue(result.isPresent());
        assertEquals("Combo Noche", result.get().name());
        assertEquals(300.0, result.get().price());
    }

    @Test
    void deleteCombo_ThrowsIfNotFound() {
        when(comboRepository.existsById(10L)).thenReturn(false);
        assertThrows(ItemNotFoundException.class, () -> comboService.deleteCombo(10L));
    }

    @Test
    void deleteCombo_DeletesIfExists() throws ItemNotFoundException {
        when(comboRepository.existsById(1L)).thenReturn(true);
        comboService.deleteCombo(1L);
        verify(comboRepository).deleteById(1L);
    }
}

