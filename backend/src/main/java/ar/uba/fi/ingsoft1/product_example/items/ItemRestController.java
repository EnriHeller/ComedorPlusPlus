package ar.uba.fi.ingsoft1.product_example.items;
import ar.uba.fi.ingsoft1.product_example.promotions.model.ItemType;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Arrays;
import java.util.List;

@RestController
@RequestMapping("/items")
@RequiredArgsConstructor
@Tag(name = "Items")
public class ItemRestController {

    private final ItemService itemService;

    @GetMapping
    public List<ItemDTO> search(
            @RequestParam(required = false) String name,
            @RequestParam(required = false) Double minPrice,
            @RequestParam(required = false) Double maxPrice,
            @RequestParam(required = false) String sort,
            @RequestParam(required = false) ItemType type,
            @RequestParam(required = false) String categories
    ) {
        List<Long> categoryList = (categories != null && !categories.isBlank())
                ? Arrays.stream(categories.split(","))
                .map(String::trim)
                .filter(s -> !s.isBlank())
                .map(Long::valueOf)
                .toList()
                : List.of();

        var filter = new ItemSearchDTO(name, minPrice, maxPrice, sort, type, categoryList);

        return itemService.getItems(filter);
    }
}

