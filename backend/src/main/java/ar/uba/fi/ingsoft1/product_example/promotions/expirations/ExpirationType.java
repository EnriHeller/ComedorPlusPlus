package ar.uba.fi.ingsoft1.product_example.promotions.expirations;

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
            return new DayExpiration(value);
        }
    },
    HOUR {
        @Override
        public Expiration build(Date value) {
            return new HourExpiration(value);
        }
    };

    public abstract Expiration build(Date value);
}