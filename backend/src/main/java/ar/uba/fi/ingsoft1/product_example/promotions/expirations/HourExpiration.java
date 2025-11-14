package ar.uba.fi.ingsoft1.product_example.promotions.expirations;

import java.time.LocalTime;
import java.time.format.DateTimeFormatter;

public class HourExpiration implements Expiration {
    private LocalTime start;
    private LocalTime end;

    public HourExpiration(String value) {
        String[] parts = value.split(",");
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("HH:mm");
        this.start = LocalTime.parse(parts[0], formatter);
        this.end = LocalTime.parse(parts[1], formatter);
    }

    public boolean isExpired() {
        LocalTime now = LocalTime.now();
        return now.isBefore(start) || now.isAfter(end);
    }
}
