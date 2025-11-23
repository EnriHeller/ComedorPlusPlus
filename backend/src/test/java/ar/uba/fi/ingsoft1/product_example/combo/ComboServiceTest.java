package ar.uba.fi.ingsoft1.product_example.combo;

import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
import ar.uba.fi.ingsoft1.product_example.items.ItemDTO;
import ar.uba.fi.ingsoft1.product_example.tag.Tag;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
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
        comboProductRepository = Mockito
                .mock(ar.uba.fi.ingsoft1.product_example.ComboProduct.ComboProductRepository.class);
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

    @Test
    void getComboById_ReturnsDto() {
        var combo = new Combo("Combo Test", "Desc", 100.0, null, null);
        combo.setId(1L);

        when(comboRepository.findById(1L)).thenReturn(Optional.of(combo));

        var result = comboService.getComboById(1L);

        assertTrue(result.isPresent());
        assertEquals("Combo Test", result.get().name());
    }

    @Test
    void getComboById_ReturnsEmptyIfNotFound() {
        when(comboRepository.findById(99L)).thenReturn(Optional.empty());

        var result = comboService.getComboById(99L);

        assertTrue(result.isEmpty());
    }

    @Test
    void updateCombo_ThrowsIfComboNotFound() {
        when(comboRepository.findById(100L)).thenReturn(Optional.empty());

        var update = new ComboUpdateDTO(Optional.of("Nuevo"), Optional.empty(),
                Optional.empty(), Optional.empty(), Optional.empty());

        assertThrows(ItemNotFoundException.class, () -> comboService.updateCombo(100L, update));
    }


    @Test
    void toDTOIncludesBasicComboFields() {
        Combo combo = new Combo("combo", "desc", 20.0, "", "photoUrl");
        combo.setId(1L);

        var dto = ItemDTO.fromCombo(combo);

        assertEquals("combo", dto.name());
        assertEquals(20.0, dto.price());
        assertEquals("photoUrl", dto.photoUrl());
    }

    @Test
    void deleteCombo_ThrowsIfComboIsInOrders() {
        when(comboRepository.existsById(1L)).thenReturn(true);
        when(orderComboRepository.findByCombo_Id(1L))
                .thenReturn(List.of(new ar.uba.fi.ingsoft1.product_example.OrderCombo.OrderCombo()));

        assertThrows(IllegalStateException.class, () -> comboService.deleteCombo(1L));
    }

    @Test
    void deleteCombo_AlsoDeletesComboProducts() throws ItemNotFoundException {
        when(comboRepository.existsById(2L)).thenReturn(true);
        when(orderComboRepository.findByCombo_Id(2L)).thenReturn(List.of());

        comboService.deleteCombo(2L);

        verify(comboProductRepository).deleteByComboId(2L);
        verify(comboRepository).deleteById(2L);
    }

    @Test
    void addTagCombo_AddsTagAndSaves() {
        var combo = new Combo("Combo", "D", 200.0, null, null);
        combo.setId(1L);

        var tag = new Tag("Vegano");
        tag.setId(10L);

        when(comboRepository.findById(1L)).thenReturn(Optional.of(combo));
        when(tagRepository.findById(10L)).thenReturn(Optional.of(tag));
        when(comboRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        var result = comboService.addTagCombo(1L, 10L);

        assertTrue(result.isPresent());
        assertTrue(combo.getTags().contains(tag));
    }

    @Test
    void addTagCombo_ReturnsEmptyIfComboNotFound() {
        when(comboRepository.findById(1L)).thenReturn(Optional.empty());

        var result = comboService.addTagCombo(1L, 10L);

        assertTrue(result.isEmpty());
    }

    @Test
    void addTagCombo_ReturnsEmptyIfTagNotFound() {
        var combo = new Combo("Combo", "D", 200.0, null, null);
        combo.setId(1L);

        when(comboRepository.findById(1L)).thenReturn(Optional.of(combo));
        when(tagRepository.findById(10L)).thenReturn(Optional.empty());

        var result = comboService.addTagCombo(1L, 10L);

        assertTrue(result.isEmpty());
    }

    @Test
    void removeTagCombo_RemovesTagAndSaves() {
        var combo = new Combo("Combo", "D", 200.0, null, null);
        combo.setId(1L);

        var tag = new Tag("Vegano");
        tag.setId(10L);

        combo.addTag(tag);

        when(comboRepository.findById(1L)).thenReturn(Optional.of(combo));
        when(tagRepository.findById(10L)).thenReturn(Optional.of(tag));
        when(comboRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        var result = comboService.removeTagCombo(1L, 10L);

        assertTrue(result.isPresent());
        assertFalse(combo.getTags().contains(tag));
    }

    @Test
    void removeTagCombo_ReturnsEmptyIfComboNotFound() {
        when(comboRepository.findById(1L)).thenReturn(Optional.empty());

        var result = comboService.removeTagCombo(1L, 10L);

        assertTrue(result.isEmpty());
    }

    @Test
    void removeTagCombo_ReturnsEmptyIfTagNotFound() {
        var combo = new Combo("C", "D", 100.0, null, null);
        combo.setId(1L);

        when(comboRepository.findById(1L)).thenReturn(Optional.of(combo));
        when(tagRepository.findById(10L)).thenReturn(Optional.empty());

        var result = comboService.removeTagCombo(1L, 10L);

        assertTrue(result.isEmpty());
    }

    @Test
    void getCombosByFilter_SortsByPriceAsc() {
        var c1 = new Combo("A", "d", 300.0, null, null);
        c1.setId(1L);
        var c2 = new Combo("B", "d", 100.0, null, null);
        c2.setId(2L);

        when(comboRepository.findAll()).thenReturn(List.of(c1, c2));

        var filter = new ComboSearchDTO(null, null, null, "price_asc");

        var result = comboService.getCombosByFilter(filter);

        assertEquals(List.of(2L, 1L),
                result.stream().map(ComboDTO::id).toList());
    }

    @Test
    void getCombosByFilter_SortsByNameDesc() {
        var c1 = new Combo("Alpha", "d", 100.0, null, null);
        c1.setId(1L);
        var c2 = new Combo("Bravo", "d", 200.0, null, null);
        c2.setId(2L);

        when(comboRepository.findAll()).thenReturn(List.of(c1, c2));

        var filter = new ComboSearchDTO(null, null, null, "name_desc");

        var result = comboService.getCombosByFilter(filter);

        assertEquals(List.of("Bravo", "Alpha"),
                result.stream().map(ComboDTO::name).toList());
    }
}
