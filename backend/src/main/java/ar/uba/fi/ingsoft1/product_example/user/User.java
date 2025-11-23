package ar.uba.fi.ingsoft1.product_example.user;

import java.util.Collection;
import java.util.List;

import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity(name = "users")
@Getter
@Setter
@NoArgsConstructor
public class User implements UserDetails, UserCredentials {

    @Getter
    @Id
    @GeneratedValue
    private Long id;

    @Column(nullable = true)
    private String username;

    @Column(nullable = true)
    private String surname;

    @Column(unique = true, nullable = true)
    private String email;

    @Column(nullable = true)
    private Integer age;

    @Column(nullable = true)
    private String address;

    @Column(name = "photo", columnDefinition = "text", nullable = true)
    private String photo;

    @Setter
    @Enumerated(EnumType.STRING)
    @Column(nullable = true)
    private Gender gender;

    @Setter
    @Column(nullable = false)
    private String password;

    @Column(nullable = false)
    private String role;

    @Column(nullable = false, columnDefinition = "boolean default false")
    private boolean active = false;


    // Constructor con campos obligatorios solamente
    public User(String username, String surname, String email, String password) {
        this.username = username;
        this.surname = surname;
        this.email = email;
        this.password = password;
        this.role = "ROLE_USER"; // Rol por defecto
        // Los campos opcionales se quedan como null por defecto
    }

    // Constructor con todos los campos (para compatibilidad con tests existentes)
    public User(String username, String surname, String email, Integer age, Gender gender, String address,
            String password, String photo) {
        this.username = username;
        this.password = password;
        this.surname = surname;
        this.email = email;
        this.age = age;
        this.gender = gender;
        this.address = address;
        this.role = "ROLE_USER"; // Rol por defecto
        this.photo = photo;
    }



    @Override
    public String email() {
        return this.email;
    }

    @Override
    public String password() {
        return this.password;
    }

    // Getter explícito necesario para Spring Data JPA findByEmail()
    public String getEmail() {
        return this.email;
    }

    @Override
    public String getPassword() {
        return this.password;
    }

    public String getRole() {
        return this.role;
    }

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return List.of(new SimpleGrantedAuthority(role));
    }

    @Override
    public String getUsername() {
        return this.username;
    }

    @Override
    public boolean isAccountNonExpired() {
        return true;
    }

    @Override
    public boolean isAccountNonLocked() {
        return true;
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }

    @Override
    public boolean isEnabled() {
        return this.active;
    }
}