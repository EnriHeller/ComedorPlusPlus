package ar.uba.fi.ingsoft1.product_example.tag;

public record TagDTO(
        Long id,
        String name
) {
    public TagDTO(Tag tag) {
        this(
                tag.getId(),
                tag.getName()
        );
    }
}
