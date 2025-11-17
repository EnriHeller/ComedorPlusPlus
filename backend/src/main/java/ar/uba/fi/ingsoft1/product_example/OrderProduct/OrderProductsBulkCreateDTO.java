package ar.uba.fi.ingsoft1.product_example.OrderProduct;

import java.util.List;

import org.springframework.validation.annotation.Validated;

import jakarta.validation.Valid;

@Validated
public record OrderProductsBulkCreateDTO(List<@Valid OrderProductBulkItemDTO> products) { }
