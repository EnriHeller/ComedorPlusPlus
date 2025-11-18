package ar.uba.fi.ingsoft1.product_example.promotions.expirations;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.Calendar;
import java.util.Date;

public class DayExpiration implements Expiration {
    private DayOfWeek dayOfWeek;

    public DayExpiration(String value) {
        this.dayOfWeek = DayOfWeek.valueOf(value);
    }

    public boolean isExpired() {
        return LocalDate.now().getDayOfWeek() != dayOfWeek;
    }

}
