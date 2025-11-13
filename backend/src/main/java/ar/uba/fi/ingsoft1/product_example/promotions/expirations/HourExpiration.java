package ar.uba.fi.ingsoft1.product_example.promotions.expirations;

import java.time.LocalTime;
import java.time.ZoneId;
import java.util.Calendar;
import java.util.Date;

public class HourExpiration implements Expiration {
    private Integer hour;

    public HourExpiration(Date date) {
        LocalTime localTime = date.toInstant()
                .atZone(ZoneId.systemDefault())
                .toLocalTime();

        this.hour = localTime.getHour();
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
