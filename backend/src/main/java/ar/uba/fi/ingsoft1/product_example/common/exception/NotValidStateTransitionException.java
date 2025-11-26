package ar.uba.fi.ingsoft1.product_example.common.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

@ResponseStatus(HttpStatus.BAD_REQUEST)
public class NotValidStateTransitionException extends RuntimeException {

    public NotValidStateTransitionException(String message) {
        super(message);
    }
}
