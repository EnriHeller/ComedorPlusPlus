package ar.uba.fi.ingsoft1.product_example.user;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import lombok.NoArgsConstructor;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.List;

@Entity(name = "users")
@NoArgsConstructor
public class User implements UserDetails, UserCredentials {

    @Id
    @GeneratedValue
    private Long id;

    @Column(unique = true, nullable = false)
    private String username;

    @Column(unique = true, nullable = false)
    private String surname;
    @Column(unique = true, nullable = false)
    private String email;

    @Column(unique = true, nullable = false)
    private int age;

    @Column(unique = true, nullable = false)
    private String gender;

    @Column(unique = true, nullable = false)
    private String address;

    @Column(unique = true, nullable = false)
    private String photo;

    @Column(nullable = false)
    private String password;

    @Column(nullable = false)
    private String role;

    public User(String username,String surname,String email, int age, String gender, String address, String password, String photo, String role) {
        this.username = username;
        this.password = password;
        this.surname = surname;
        this.email = email;
        this.age = age;
        this.gender = gender;
        this.address = address;
        this.role = role;
        this.photo = photo;
    }

    @Override
    public String username() {
        return this.username;
    }

    @Override
    public String password() {
        return this.password;
    }

    @Override
    public String getUsername() {
        return this.username;
    }

    @Override
    public String getPassword() {
        return this.password;
    }

    public String getRole() {
        return role;
    }

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return List.of(new SimpleGrantedAuthority(role));
    }
}
