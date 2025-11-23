package ar.uba.fi.ingsoft1.product_example.promotions.expirations;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.ZoneId;

public class DayExpiration implements Expiration {
    private static final ZoneId ARGENTINA_ZONE = ZoneId.of("America/Argentina/Buenos_Aires");
    private DayOfWeek dayOfWeek;

    public DayExpiration(String value) {
        this.dayOfWeek = DayOfWeek.valueOf(value);
    }

    public boolean isExpired() {
        return LocalDate.now(ARGENTINA_ZONE).getDayOfWeek() != dayOfWeek;
    }
}