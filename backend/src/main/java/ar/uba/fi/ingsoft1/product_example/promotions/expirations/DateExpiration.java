package ar.uba.fi.ingsoft1.product_example.promotions.expirations;

import java.time.LocalDateTime;
import java.time.OffsetDateTime;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeFormatterBuilder;
import java.time.temporal.ChronoField;
import java.util.Date;

public class DateExpiration implements Expiration {
    private Date expDate;

    public DateExpiration(String value) {
        try {
            OffsetDateTime odt = OffsetDateTime.parse(value);
            this.expDate = Date.from(odt.toInstant());
            return;
        } catch (Exception ignore) {}

        try {
            DateTimeFormatter FLEXIBLE = new DateTimeFormatterBuilder()
                    .appendPattern("yyyy-MM-dd HH:mm:ss")
                    .optionalStart()
                    .appendLiteral('.')
                    .appendFraction(ChronoField.MILLI_OF_SECOND, 1, 3, false)
                    .optionalEnd()
                    .toFormatter();

            LocalDateTime ldt = LocalDateTime.parse(value, FLEXIBLE);
            this.expDate = Date.from(ldt.atZone(ZoneId.of("America/Argentina/Buenos_Aires")).toInstant());
            return;
        } catch (Exception ignore) {}

        throw new IllegalArgumentException("Invalid date format: " + value);
    }




    public boolean isExpired() {
        if (expDate == null) return false;
        return new Date().after(expDate);
    }

}

