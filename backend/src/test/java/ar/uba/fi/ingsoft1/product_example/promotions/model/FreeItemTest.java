package ar.uba.fi.ingsoft1.product_example.promotions.model;

import ar.uba.fi.ingsoft1.product_example.pricedEntity.PricedEntity;
import ar.uba.fi.ingsoft1.product_example.pricedItem.PricedItem;
import org.junit.jupiter.api.Test;

import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class FreeItemTest {

    private PricedItem mockItem(long id, double price, int qty) {
        PricedItem p = mock(PricedItem.class);
        PricedEntity e = mock(PricedEntity.class);

        when(e.getId()).thenReturn(id);
        when(e.getPrice()).thenReturn(price);
        when(p.getEntity()).thenReturn(e);
        when(p.getQuantity()).thenReturn(qty);
        return p;
    }

    @Test
    void returnsNormalPriceIfNotFreeItem() {
        var strategy = new FreeItem("10,20");
        var item = mockItem(99, 100.0, 2);

        double result = strategy.apply(new ArrayList<>(), item);

        assertEquals(200.0, result);
    }

    @Test
    void returnsNormalPriceIfTriggerMissing() {
        var strategy = new FreeItem("10,20");
        var free = mockItem(20, 50.0, 2);

        List<PricedItem> cart = new ArrayList<>();
        cart.add(free);

        double result = strategy.apply(cart, free);
        assertEquals(100.0, result);
    }

    @Test
    void appliesFreeCorrectly() {
        var strategy = new FreeItem("10,20");

        var trigger = mockItem(10, 100.0, 1);
        var free = mockItem(20, 50.0, 2);

        List<PricedItem> cart = new ArrayList<>();
        cart.add(trigger);
        cart.add(free);

        double result = strategy.apply(cart, free);

        assertEquals(50.0, result);
        assertFalse(cart.contains(trigger));
        assertFalse(cart.contains(free));
    }

    @Test
    void freeEqualToGiftQty_makesItemFree() {
        var strategy = new FreeItem("10,20");

        var trigger = mockItem(10, 100.0, 2);
        var free = mockItem(20, 50.0, 2);

        List<PricedItem> cart = new ArrayList<>();
        cart.add(trigger);
        cart.add(free);

        double result = strategy.apply(cart, free);

        assertEquals(0.0, result);
    }
}
