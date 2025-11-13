package ar.uba.fi.ingsoft1.product_example.promotions.expirations;

import java.util.Date;

public class DateExpiration implements Expiration {
    private Date expDate;

    public DateExpiration(Date expDate) {
        this.expDate = expDate;
    }

    public boolean isExpired() {
        if (expDate == null) return false;
        Date now = new Date();
        return now.after(expDate);
    }
}
