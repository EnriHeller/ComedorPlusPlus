package ar.uba.fi.ingsoft1.product_example.config.security;

import java.util.List;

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

@Configuration
@EnableWebSecurity(debug = false)
public class SecurityConfig {

    public static final String[] PUBLIC_ENDPOINTS = { "/users", "/sessions", "/email/forgot-password",
            "/email/reset-password", "/email/validate-token" };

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
                        .requestMatchers(HttpMethod.POST, "/orders").authenticated()
                        .requestMatchers(HttpMethod.POST, "/ingredients").hasRole("ADMIN")
                        .requestMatchers(HttpMethod.POST, "/combos").hasRole("ADMIN")
                        .requestMatchers(HttpMethod.POST, "/combos-products").hasRole("ADMIN")
                        .requestMatchers(HttpMethod.POST, "/product-ingredients").hasRole("ADMIN")
                        .requestMatchers(HttpMethod.POST, "/orders-products").hasRole("ADMIN")
                        .requestMatchers(HttpMethod.POST, "/orders-combos").hasRole("ADMIN")
                        .requestMatchers(HttpMethod.POST, "/cart").authenticated()
                        .requestMatchers(HttpMethod.POST, "/cart/cart-product").authenticated()
                        .requestMatchers(HttpMethod.POST, "/cart/cart-combo").authenticated()
                        .requestMatchers(HttpMethod.POST, "/tags").authenticated()
                        .requestMatchers(HttpMethod.GET, "/users").hasRole("ADMIN")
                        .requestMatchers(HttpMethod.PATCH, "/users/{id}/role").hasRole("ADMIN")
//TODO OrdersReady      .requestMatchers("/").authenticated()
                        .requestMatchers("/payments/**").authenticated()
                        .requestMatchers("/combos/**").authenticated()
                        .requestMatchers("/email/**").authenticated()
                        .requestMatchers("/orders/**").authenticated()
                        .requestMatchers("/ingredients/**").authenticated()
                        .requestMatchers("/combos-products/**").authenticated()
                        .requestMatchers("/orders-products/**").authenticated()
                        .requestMatchers("/orders-combos/**").authenticated()
                        .requestMatchers("/products-ingredients/**").authenticated()
                        .requestMatchers("/brands/**").authenticated()
                        .requestMatchers("/products/**").authenticated()
                        .requestMatchers("/cart/**").authenticated()
                        .requestMatchers("/tags/**").authenticated()
                        .requestMatchers("/users/**").authenticated()
                        .requestMatchers("/promotions/**").authenticated()
                        .requestMatchers("/items/**").authenticated()
                        .anyRequest().denyAll())
                .sessionManagement(
                        sessionManager -> sessionManager.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .addFilterBefore(authFilter, UsernamePasswordAuthenticationFilter.class)
                .build();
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