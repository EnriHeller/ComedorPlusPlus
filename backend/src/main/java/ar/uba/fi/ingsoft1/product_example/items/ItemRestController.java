package ar.uba.fi.ingsoft1.product_example.items;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/items")
@RequiredArgsConstructor
@Tag(name = "Items")
public class ItemRestController {

    private final ItemService itemService;

    @GetMapping
    public List<ItemDTO> getItems(ItemSearchDTO filter) {
        return itemService.getItems(filter);
    }
}

