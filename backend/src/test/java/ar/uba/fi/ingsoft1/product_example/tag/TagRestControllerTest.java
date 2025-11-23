package ar.uba.fi.ingsoft1.product_example.tag;

import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
import ar.uba.fi.ingsoft1.product_example.config.security.JwtService;
import ar.uba.fi.ingsoft1.product_example.config.security.SecurityConfig;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;
import java.util.Optional;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.doThrow;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(TagRestController.class)
@Import({ SecurityConfig.class, JwtService.class })
class TagRestControllerTest {

    @Autowired
    MockMvc mvc;

    @Autowired
    ObjectMapper mapper;

    @MockitoBean
    TagService tagService;

    @Test
    @WithMockUser
    void createTag_returnsCreated() throws Exception {
        TagCreateDTO createDTO = new TagCreateDTO("food");
        TagDTO tagDTO = new TagDTO(1L, "food");

        Mockito.when(tagService.createTag(any())).thenReturn(tagDTO);

        mvc.perform(post("/tags")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(createDTO)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(1L))
                .andExpect(jsonPath("$.name").value("food"));
    }

    @Test
    @WithMockUser
    void getAllTags_returnsList() throws Exception {
        List<TagDTO> tags = List.of(
                new TagDTO(1L, "food"),
                new TagDTO(2L, "drink")
        );

        Mockito.when(tagService.getAllTags()).thenReturn(tags);

        mvc.perform(get("/tags"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(2))
                .andExpect(jsonPath("$[0].name").value("food"))
                .andExpect(jsonPath("$[1].name").value("drink"));
    }

    @Test
    @WithMockUser
    void updateTag_returnsUpdatedOptional() throws Exception {
        TagUpdateDTO updateDTO = new TagUpdateDTO(Optional.of("updated-name"));
        TagDTO updated = new TagDTO(1L, "updated-name");

        Mockito.when(tagService.updateTag(eq(1L), any()))
                .thenReturn(Optional.of(updated));

        mvc.perform(patch("/tags/1")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(updateDTO)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("updated-name"));
    }

    @Test
    @WithMockUser
    void updateTag_returnsEmptyOptional() throws Exception {
        TagUpdateDTO updateDTO = new TagUpdateDTO(Optional.of("new-name"));

        Mockito.when(tagService.updateTag(eq(1L), any()))
                .thenReturn(Optional.empty());

        mvc.perform(patch("/tags/1")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(updateDTO)))
                .andExpect(status().isOk())
                .andExpect(content().string("null"));
    }

    @Test
    @WithMockUser
    void deleteTag_noContent() throws Exception {
        mvc.perform(delete("/tags/1"))
                .andExpect(status().isNoContent());
    }

    @Test
    @WithMockUser
    void deleteTag_notFound() throws Exception {
        doThrow(new ItemNotFoundException("Tag", 1L))
                .when(tagService).deleteTag(1L);

        mvc.perform(delete("/tags/1"))
                .andExpect(status().isNotFound());
    }
}
