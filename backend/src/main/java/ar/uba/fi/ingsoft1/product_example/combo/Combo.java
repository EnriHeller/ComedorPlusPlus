package ar.uba.fi.ingsoft1.product_example.combo;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Combo {
    @Id
    @GeneratedValue
    private Long id;

    private String name;

    private String description;

    private Integer price;


    public Combo(String name, String description, Integer price) {
        this.name = name;
        this.description = description;
        this.price = price;

    }
}

