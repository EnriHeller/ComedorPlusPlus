package ar.uba.fi.ingsoft1.product_example.promotions.expirations;

import java.time.Instant;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeFormatterBuilder;
import java.time.temporal.ChronoField;
import java.util.Date;

public class DateExpiration implements Expiration {
    private Date expDate;

    public DateExpiration(String value) {
        // 1) Primero intentar ISO-8601
        try {
            this.expDate = Date.from(Instant.parse(value));
            return;
        } catch (Exception ignore) {}

        // 2) Intentar formato flexible tipo "2025-11-17 20:12:14.08" o ".8" o ".123"
        try {
            DateTimeFormatter FLEXIBLE = new DateTimeFormatterBuilder()
                    .appendPattern("yyyy-MM-dd HH:mm:ss")
                    .optionalStart()
                    .appendLiteral('.')
                    .appendFraction(ChronoField.MILLI_OF_SECOND, 1, 3, false)
                    .optionalEnd()
                    .toFormatter();

            LocalDateTime ldt = LocalDateTime.parse(value, FLEXIBLE);
            this.expDate = Date.from(ldt.atZone(ZoneId.systemDefault()).toInstant());
            return;
        } catch (Exception ignore) {}

        throw new IllegalArgumentException("Invalid date format: " + value);
    }



    public boolean isExpired() {
        if (expDate == null) return false;
        return new Date().after(expDate);
    }

}

