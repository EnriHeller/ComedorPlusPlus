package ar.uba.fi.ingsoft1.product_example.promotions.model;

import ar.uba.fi.ingsoft1.product_example.pricedEntity.PricedEntity;
import ar.uba.fi.ingsoft1.product_example.pricedItem.PricedItem;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class NxMTest {

    private PricedItem mockItem(double price, int qty) {
        PricedItem p = mock(PricedItem.class);
        PricedEntity e = mock(PricedEntity.class);

        when(e.getPrice()).thenReturn(price);
        when(p.getEntity()).thenReturn(e);
        when(p.getQuantity()).thenReturn(qty);
        return p;
    }

    @Test
    void appliesNxM_correctly() {
        var strategy = new NxM("3,2");
        var item = mockItem(100.0, 6);

        double result = strategy.apply(null, item);

        assertEquals(400.0, result);
    }

    @Test
    void appliesNxM_withRemainder() {
        var strategy = new NxM("3,2");
        var item = mockItem(50.0, 5);

        double result = strategy.apply(null, item);

        assertEquals(200.0, result);
    }

    @Test
    void noSetsJustPayAll() {
        var strategy = new NxM("3,2");
        var item = mockItem(10.0, 2);

        double result = strategy.apply(null, item);
        assertEquals(20.0, result);
    }
}
