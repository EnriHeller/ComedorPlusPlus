package ar.uba.fi.ingsoft1.product_example.tag;

import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
@RequiredArgsConstructor
public class TagService {
    private final TagRepository tagRepository;

    public TagDTO createTag(TagCreateDTO data) {
        var tag = data.asTag();
        return new TagDTO(tagRepository.save(tag));
    }

    public List<TagDTO> getAllTags() {
        return tagRepository.findAll().stream()
                .map(TagDTO::new)
                .toList();
    }

    public void deleteTag(Long id) throws ItemNotFoundException {
        var tag = tagRepository.findById(id).orElseThrow(() -> new ItemNotFoundException("Tag", id));
        tag.getProducts().forEach(product -> product.getTags().remove(tag));
        tag.getCombos().forEach(combo -> combo.getTags().remove(tag));
        tagRepository.delete(tag);
    }
    public Optional<TagDTO> updateTag(Long id, TagUpdateDTO update) {
        return tagRepository.findById(id).map(update::applyTo).map(tagRepository::save).map(TagDTO::new);
    }

}
