package com.eshop.eshop.security;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder; // Import ajouté
import org.springframework.security.crypto.password.PasswordEncoder; // Import ajouté
import java.util.Arrays;

@Configuration
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthFilter;

    public SecurityConfig(JwtAuthenticationFilter jwtAuthFilter) {
        this.jwtAuthFilter = jwtAuthFilter;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

        http // l’objet principal qui permet de configurer toute la sécurité HTTP de
             // l’application
             // ============================================================================
             // CONFIGURATION CORS (Cross-Origin Resource Sharing)
             // ============================================================================
                .cors(cors -> cors.configurationSource(corsConfigurationSource()))

                // ============================================================================
                // DÉSACTIVATION DE CSRF (Cross-Site Request Forgery), car il y a jwt, csrf
                // permet de proteger contre les attaques, par exemple si un hacker force
                // l'utilisateur de faire une action...
                // ============================================================================
                .csrf(csrf -> csrf.disable())

                // ============================================================================
                // CONFIGURATION DES AUTORISATIONS DES REQUÊTES HTTP
                // ============================================================================
                .authorizeHttpRequests(auth -> auth
                        // Autoriser les requêtes OPTIONS (preflight CORS)
                        .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()

                        // Routes publiques - accessibles sans authentification
                        .requestMatchers("/auth/**").permitAll()
                        .requestMatchers("/images/**").permitAll()
                        .requestMatchers("/invoices/**").permitAll() // Factures PDF
                        .requestMatchers("/static/**").permitAll()
                        .requestMatchers("/api/recommandations/**").permitAll() // Recommandations publiques

                        // POST /api/produits : Créer un produit (sécurisé par @PreAuthorize)
                        // DELETE /api/produits/* : Supprimer un produit (sécurisé par @PreAuthorize)

                        // GET Public : Produits et Catégories accessibles à tous
                        .requestMatchers(HttpMethod.GET, "/api/produits/**").permitAll()
                        .requestMatchers(HttpMethod.GET, "/api/categories/**").permitAll()

                        // Routes du panier - nécessitent une authentification
                        .requestMatchers("/api/panier/**").authenticated()

                        // Routes des commandes - nécessitent une authentification
                        .requestMatchers("/api/commandes/**").authenticated()

                        // Toutes les autres routes nécessitent une authentification JWT
                        .anyRequest().authenticated())

                // ============================================================================
                // CONFIGURATION DE LA GESTION DES SESSIONS, stateless car avec jwt pas besoin
                // de session, car on envoie tous la requete
                // ============================================================================
                .sessionManagement(session -> session
                        .sessionCreationPolicy(SessionCreationPolicy.STATELESS));

        // ============================================================================
        // AJOUT DU FILTRE JWT PERSONNALISÉ
        // ============================================================================
        http.addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    // ============================================================================
    // MÉTHODE CORS CONFIGURATION SOURCE (AJOUTEZ CETTE MÉTHODE), c'est ce qu'on a
    // utiliser dans cors.... en haut
    // ============================================================================
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();

        // Autoriser React sur localhost:3000
        configuration.setAllowedOrigins(Arrays.asList("http://localhost:3000"));

        // Autoriser toutes les méthodes HTTP
        configuration.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS"));

        // Autoriser tous les headers nécessaires
        configuration.setAllowedHeaders(Arrays.asList("*"));

        // Autoriser l'envoi de cookies/credentials (cookies, header comme
        // Authorization)
        configuration.setAllowCredentials(true);

        // Appliquer cette configuration à tous les endpoints
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource(); // ca c’est une classe de Spring
                                                                                        // qui indique au serveur
                                                                                        // quelles règles CORS appliquer
                                                                                        // pour quelles URLs
        source.registerCorsConfiguration("/**", configuration); // ici on applique la configuration a toute les routes

        return source;
    }

    // AuthenticationManager est le cerveau de l’authentification
    // dans Spring Security, il vérifie l’email/mdps,
    // charge l’utilisateur depuis la base,
    // compare le mdps avec le hash,etc

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}