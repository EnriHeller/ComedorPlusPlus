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
@NoArgsConstructor
public class User implements UserDetails, UserCredentials {

    @Id
    @GeneratedValue
    private Long id;

    @Column(unique = true, nullable = false)
    private String username;

    @Column(nullable = false)
    private String surname;
    @Column(unique = true, nullable = false)
    private String email;

    @Column(nullable = true)
    private Integer age;
    private String address;
    private String photo;

<<<<<<< HEAD
    @Setter
=======
    @Enumerated(EnumType.STRING)
    private Gender gender;

>>>>>>> 6ed73986a9f390ca0e25a601faa3a76ab1e12c6c
    @Column(nullable = false)
    private String password;

    @Column(nullable = false)
    private String role;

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

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return List.of(new SimpleGrantedAuthority(role));
    }
}
