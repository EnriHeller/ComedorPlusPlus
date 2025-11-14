package ar.uba.fi.ingsoft1.product_example.promotions.expirations;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.Calendar;
import java.util.Date;

public class DayExpiration implements Expiration {
    private DayOfWeek dayOfWeek;

    public DayExpiration(Date date) {
        LocalDate localDate = date.toInstant()
                .atZone(ZoneId.systemDefault())
                .toLocalDate();

        this.dayOfWeek = localDate.getDayOfWeek();
    }

    public boolean isExpired() {
        if (dayOfWeek == null) return false;

        Date now = new Date();
        Calendar cal = Calendar.getInstance();
        cal.setTime(now);

        int today = cal.get(Calendar.DAY_OF_WEEK);
        int normalized = (today == Calendar.SUNDAY) ? 7 : today - 1;
        DayOfWeek todayDay = DayOfWeek.of(normalized);
        return !todayDay.equals(dayOfWeek);
    }

}
