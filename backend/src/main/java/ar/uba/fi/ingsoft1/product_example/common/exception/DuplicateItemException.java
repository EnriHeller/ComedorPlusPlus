package ar.uba.fi.ingsoft1.product_example.common.exception;

public class DuplicateItemException extends Exception {
    public DuplicateItemException(String entity, String field, String value) {
        super(String.format("A %s with %s '%s' already exists", entity, field, value));
    }
}
