package ar.uba.fi.ingsoft1.product_example.common.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

@ResponseStatus(HttpStatus.CONFLICT)
public class NotAvailableStockException extends RuntimeException {
    public NotAvailableStockException(String productName, int requested, int available) {
        super(String.format(
                "Not enough stock for %s: requested %d but only %d available",
                productName, requested, available
        ));
    }
}
