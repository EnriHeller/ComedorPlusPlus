package ar.uba.fi.ingsoft1.product_example.tag;

import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/tags")
@Validated
@RequiredArgsConstructor
@Tag(name = "Tag")
public class TagRestController {
    private final TagService tagService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public TagDTO createTag(@Valid @RequestBody TagCreateDTO data) {
        return tagService.createTag(data);
    }

    @GetMapping
    public List<TagDTO> getAllTags() {
        return tagService.getAllTags();
    }

    @PatchMapping("/{id}")
    public Optional<TagDTO> updateTag(@PathVariable Long id, @Valid @RequestBody TagUpdateDTO data) {
        return tagService.updateTag(id, data);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteTag(@PathVariable Long id) throws ItemNotFoundException {
        tagService.deleteTag(id);
    }
}
