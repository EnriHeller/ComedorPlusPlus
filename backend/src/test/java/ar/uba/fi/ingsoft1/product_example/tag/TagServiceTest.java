package ar.uba.fi.ingsoft1.product_example.tag;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.util.List;
import java.util.Optional;
import java.util.Set;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import ar.uba.fi.ingsoft1.product_example.combo.Combo;
import ar.uba.fi.ingsoft1.product_example.common.exception.DuplicateItemException;
import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
import ar.uba.fi.ingsoft1.product_example.products.Product;

class TagServiceTest {

    private TagRepository tagRepository;
    private TagService tagService;

    @BeforeEach
    void setup() {
        tagRepository = mock(TagRepository.class);
        tagService = new TagService(tagRepository);
    }

    @Test
    void createTag_savesAndReturnsDTO() throws DuplicateItemException {
        TagCreateDTO dto = mock(TagCreateDTO.class);
        Tag tag = new Tag();
        tag.setId(1L);
        tag.setName("Vegetariano");

        when(dto.name()).thenReturn("Vegetariano");
        when(dto.asTag()).thenReturn(tag);
        when(tagRepository.existsByNameIgnoreCase("Vegetariano")).thenReturn(false);
        when(tagRepository.save(tag)).thenReturn(tag);

        TagDTO result = tagService.createTag(dto);

        assertThat(result.id()).isEqualTo(1L);
        verify(tagRepository).existsByNameIgnoreCase("Vegetariano");
        verify(tagRepository).save(tag);
    }

    @Test
    void createTag_whenNameAlreadyExists_throwsDuplicateItemException() {
        TagCreateDTO dto = new TagCreateDTO("Vegetariano");

        when(tagRepository.existsByNameIgnoreCase("Vegetariano")).thenReturn(true);

        DuplicateItemException exception = assertThrows(
                DuplicateItemException.class,
                () -> tagService.createTag(dto));

        assertThat(exception.getMessage()).contains("Tag");
        assertThat(exception.getMessage()).contains("name");
        assertThat(exception.getMessage()).contains("Vegetariano");
        verify(tagRepository).existsByNameIgnoreCase("Vegetariano");
        verify(tagRepository, never()).save(any());
    }

    @Test
    void createTag_whenNameExistsWithDifferentCase_throwsDuplicateItemException() {
        TagCreateDTO dto = new TagCreateDTO("VEGETARIANO");

        when(tagRepository.existsByNameIgnoreCase("VEGETARIANO")).thenReturn(true);

        DuplicateItemException exception = assertThrows(
                DuplicateItemException.class,
                () -> tagService.createTag(dto));

        assertThat(exception.getMessage()).contains("VEGETARIANO");
        verify(tagRepository).existsByNameIgnoreCase("VEGETARIANO");
        verify(tagRepository, never()).save(any());
    }

    @Test
    void getAllTags_returnsMappedDTOs() {
        Tag t1 = new Tag();
        t1.setId(1L);
        Tag t2 = new Tag();
        t2.setId(2L);

        when(tagRepository.findAll()).thenReturn(List.of(t1, t2));

        List<TagDTO> result = tagService.getAllTags();

        assertThat(result).hasSize(2);
        assertThat(result.stream().map(TagDTO::id)).containsExactly(1L, 2L);
    }

    @Test
    void deleteTag_removesTagFromProductsAndCombos_andDeletesTag() throws Exception {
        Tag tag = new Tag();
        tag.setId(10L);

        Set<Tag> productTags1 = new java.util.HashSet<>(Set.of(tag));
        Set<Tag> productTags2 = new java.util.HashSet<>(Set.of(tag));
        Set<Tag> comboTags1 = new java.util.HashSet<>(Set.of(tag));

        var product1 = mock(Product.class);
        var product2 = mock(Product.class);

        when(product1.getTags()).thenReturn(productTags1);
        when(product2.getTags()).thenReturn(productTags2);

        var combo1 = mock(Combo.class);
        when(combo1.getTags()).thenReturn(comboTags1);

        tag.setProducts(Set.of(product1, product2));
        tag.setCombos(Set.of(combo1));

        when(tagRepository.findById(10L)).thenReturn(Optional.of(tag));

        tagService.deleteTag(10L);

        assertThat(productTags1).doesNotContain(tag);
        assertThat(productTags2).doesNotContain(tag);
        assertThat(comboTags1).doesNotContain(tag);

        verify(tagRepository).delete(tag);
    }

    @Test
    void deleteTag_whenTagNotFound_throwsException() {
        when(tagRepository.findById(5L)).thenReturn(Optional.empty());

        assertThrows(ItemNotFoundException.class, () -> tagService.deleteTag(5L));
    }

    @Test
    void updateTag_whenExists_updatesAndSaves() {
        Tag original = new Tag();
        original.setId(3L);

        Tag updated = new Tag();
        updated.setId(3L);
        updated.setName("Updated!");

        TagUpdateDTO updater = mock(TagUpdateDTO.class);

        when(tagRepository.findById(3L)).thenReturn(Optional.of(original));
        when(updater.applyTo(original)).thenReturn(updated);
        when(tagRepository.save(updated)).thenReturn(updated);

        Optional<TagDTO> result = tagService.updateTag(3L, updater);

        assertThat(result).isPresent();
        assertThat(result.get().id()).isEqualTo(3L);
        verify(tagRepository).save(updated);
    }

    @Test
    void updateTag_whenNotFound_returnsEmpty() {
        when(tagRepository.findById(99L)).thenReturn(Optional.empty());

        Optional<TagDTO> result = tagService.updateTag(99L, mock(TagUpdateDTO.class));

        assertThat(result).isEmpty();
        verify(tagRepository, never()).save(any());
    }
}
