package ar.uba.fi.ingsoft1.product_example.promotions.expirations;

import java.util.Calendar;
import java.util.Date;

public class HourExpiration implements Expiration {
    private Integer hour;

    public HourExpiration(Integer hour) {
        this.hour = hour;
    }

    public boolean isExpired() {
        if (hour == null) return false;

        Date now = new Date();
        Calendar cal = Calendar.getInstance();
        cal.setTime(now);
        int currentHour = cal.get(Calendar.HOUR_OF_DAY);
        return currentHour >= hour;
    }

}
