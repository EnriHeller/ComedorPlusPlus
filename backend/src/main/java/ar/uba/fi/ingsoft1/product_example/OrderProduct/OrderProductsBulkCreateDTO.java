package ar.uba.fi.ingsoft1.product_example.OrderProduct;

import java.util.List;

public record OrderProductsBulkCreateDTO(List<OrderProductBulkItemDTO> products) { }
