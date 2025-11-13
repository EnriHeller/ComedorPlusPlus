package ar.uba.fi.ingsoft1.product_example.promotions.expirations;

import java.util.Calendar;
import java.util.Date;

public enum ExpirationType {
    DATE {
        @Override
        public Expiration build(Date value) {
            return new DateExpiration(value);
        }
    },
    DAY {
        @Override
        public Expiration build(Date value) {
            Calendar cal = Calendar.getInstance();
            cal.setTime(value);
            int day = cal.get(Calendar.DAY_OF_WEEK);
            int normalized = (day == Calendar.SUNDAY) ? 7 : day - 1;
            return new DayExpiration(java.time.DayOfWeek.of(normalized));
        }
    },
    HOUR {
        @Override
        public Expiration build(Date value) {
            Calendar cal = Calendar.getInstance();
            cal.setTime(value);
            return new HourExpiration(cal.get(Calendar.HOUR_OF_DAY));
        }
    };

    public abstract Expiration build(Date value);
}