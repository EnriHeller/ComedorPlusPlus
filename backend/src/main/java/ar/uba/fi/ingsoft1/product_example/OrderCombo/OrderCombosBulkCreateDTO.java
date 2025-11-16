package ar.uba.fi.ingsoft1.product_example.OrderCombo;

import java.util.List;

import org.springframework.validation.annotation.Validated;

import jakarta.validation.Valid;

@Validated
public record OrderCombosBulkCreateDTO(List<@Valid OrderComboBulkItemDTO> combos) { }
