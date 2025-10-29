package ar.uba.fi.ingsoft1.product_example.config.security;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;

@Configuration
@EnableWebSecurity(debug = false)
public class SecurityConfig {

    public static final String[] PUBLIC_ENDPOINTS = {"/users", "/sessions", "/email/forgot-password", "/email/reset-password"};

    private final JwtAuthFilter authFilter;

    @Autowired
    SecurityConfig(JwtAuthFilter authFilter) {
        this.authFilter = authFilter;
    }

    @Bean
    AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }

    @Bean
    SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
<<<<<<< HEAD
        return http
                .csrf(csrf -> csrf.disable())
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/error").permitAll()
                        .requestMatchers("/swagger-ui/**").permitAll()
                        .requestMatchers("/v3/api-docs/**").permitAll()
                        .requestMatchers(PUBLIC_ENDPOINTS).permitAll()
                        .requestMatchers(HttpMethod.POST, "/brands").hasRole("ADMIN")
                        .requestMatchers(HttpMethod.POST, "/email").hasRole("ADMIN")
                        .requestMatchers(HttpMethod.POST, "/products").hasRole("ADMIN")
=======
        return http.csrf(csrf -> csrf.disable())
                .authorizeHttpRequests(auth -> auth.requestMatchers("/error").permitAll()
                        .requestMatchers("/swagger-ui/**").permitAll().requestMatchers("/v3/api-docs/**").permitAll()
                        .requestMatchers(PUBLIC_ENDPOINTS).permitAll().requestMatchers(HttpMethod.POST, "/brands")
                        .hasRole("ADMIN").requestMatchers(HttpMethod.POST, "/products").hasRole("ADMIN")
>>>>>>> 6ed73986a9f390ca0e25a601faa3a76ab1e12c6c
                        .requestMatchers(HttpMethod.POST, "/orders").hasRole("ADMIN")
                        .requestMatchers(HttpMethod.POST, "/ingredients").hasRole("ADMIN")
                        .requestMatchers(HttpMethod.POST, "/combos").hasRole("ADMIN")
                        .requestMatchers(HttpMethod.POST, "/combos-products").hasRole("ADMIN")
                        .requestMatchers(HttpMethod.POST, "/product-ingredients").hasRole("ADMIN")
                        .requestMatchers(HttpMethod.POST, "/orders-products").hasRole("ADMIN")
                        .requestMatchers(HttpMethod.POST, "/orders-combos").hasRole("ADMIN")
<<<<<<< HEAD
                        .requestMatchers("/combos/**").authenticated()
                        .requestMatchers("/email/**").authenticated()
                        .requestMatchers("/orders/**").authenticated()
                        .requestMatchers("/ingredients/**").authenticated()
                        .requestMatchers("/combos-products/**").authenticated()
                        .requestMatchers("/orders-products/**").authenticated()
=======
                        .requestMatchers("/combos/**").authenticated().requestMatchers("/orders/**").authenticated()
                        .requestMatchers("/ingredients/**").authenticated().requestMatchers("/combos-products/**")
                        .authenticated().requestMatchers("/orders-products/**").authenticated()
>>>>>>> 6ed73986a9f390ca0e25a601faa3a76ab1e12c6c
                        .requestMatchers("/orders-combos/**").authenticated()
                        .requestMatchers("/products-ingredients/**").authenticated().requestMatchers("/brands/**")
                        .authenticated().requestMatchers("/products/**").authenticated().requestMatchers("/combos/**")
                        .authenticated().requestMatchers("/combos-products/**").authenticated().anyRequest().denyAll())
                .sessionManagement(
                        sessionManager -> sessionManager.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .addFilterBefore(authFilter, UsernamePasswordAuthenticationFilter.class).build();
    }

    @Bean
    UrlBasedCorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        configuration.setAllowedOrigins(List.of("*"));
        configuration.setAllowedMethods(List.of("*"));
        configuration.setAllowedHeaders(List.of("*"));
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);
        return source;
    }

    @Bean
    PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
