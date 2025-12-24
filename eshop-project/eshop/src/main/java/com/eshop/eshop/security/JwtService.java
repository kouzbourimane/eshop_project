package com.eshop.eshop.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Service;

import java.security.Key;
import java.util.Date;

@Service
public class JwtService {

    // 🔐 Clé secrète pour signer le JWT, token=header+payload+secret:
    // ca garantit que l'utilisateur ne peut pas modifier le token
    private static final String SECRET_KEY = "f3x9Ks8Jp1qL7m2A6cZ8tY3uB4wH9eQ2rT5yN1mP4sV7xW6dE3cR9aT8vU5bY1";

    // Durée de validité du token (ici 24 heures)
    private final long EXPIRATION = 1000 * 60 * 60 * 24; // 24h

    // 🔑 Retourne la clé secrète sous forme de Key pour signer le token
    private Key getSigningKey() {
        return Keys.hmacShaKeyFor(SECRET_KEY.getBytes());
    }

    // ===============================
    // Générer un JWT
    // ===============================
    public String generateToken(String email) {
        return Jwts.builder()
                .setSubject(email) // L'email de l'utilisateur
                .setIssuedAt(new Date()) // Date de création du token
                .setExpiration(new Date(System.currentTimeMillis() + EXPIRATION)) // Date d'expiration
                .signWith(getSigningKey(), SignatureAlgorithm.HS256) // Signature HMAC SHA-256
                .compact(); // Termine la construction et retourne le token JWT sous forme de chaîne
                            // compacte
    }

    // ===============================
    // Extraire l'email depuis le token
    // extractAllClaims extrait toutes les données du token
    // voir l'interface Claims pour je comprend getSubject() getExpiration()...
    // ===============================
    public String extractEmail(String token) {
        return extractAllClaims(token).getSubject();
    }

    // ===============================
    // Vérifier si le token est valide
    // on verifie si email est le meme puis si le token est expire
    // ===============================
    public boolean isTokenValid(String token, String email) {
        return email.equals(extractEmail(token)) && !isTokenExpired(token);
    }

    // Vérifie si le token est expiré
    private boolean isTokenExpired(String token) {
        return extractAllClaims(token).getExpiration().before(new Date());
    }

    // Lire tous les claims (payload) du token
    // claims = payload (contenu) du token
    private Claims extractAllClaims(String token) {
        return Jwts.parser() // Crée le parser
                .setSigningKey(getSigningKey()) // Définit la clé pour vérifier la signature
                .build() // Construit le JwtParser configuré
                .parseClaimsJws(token) // Parse le token signé
                .getBody(); // Retourne le corps du token (claims)
    }
}
