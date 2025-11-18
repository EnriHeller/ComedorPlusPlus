package ar.uba.fi.ingsoft1.product_example.promotions.expirations;

public enum ExpirationType {
    DATE {
        @Override
        public Expiration build(String value) {
            return new DateExpiration(value);
        }
    },
    DAY {
        @Override
        public Expiration build(String value) {
            return new DayExpiration(value);
        }
    },
    HOUR {
        @Override
        public Expiration build(String value) {
            return new HourExpiration(value);
        }
    };

    public abstract Expiration build(String value);
}