package com.eshop.eshop.security;

import com.eshop.eshop.model.Utilisateur;
import com.eshop.eshop.repository.UtilisateurRepository;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.util.Collections;
import java.util.Optional;

/**
 * Filtre d'authentification JWT qui intercepte chaque requête HTTP
 * pour vérifier et valider les tokens JWT dans les headers Authorization.
 *
 * Ce filtre s'exécute une fois par requête et est responsable de :
 * - Extraire le token JWT du header Authorization
 * - Valider le token et l'utilisateur associé
 * - Configurer le contexte de sécurité Spring si l'authentification est valide
 */
@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtService jwtService;
    private final UtilisateurRepository utilisateurRepository;

    /**
     * Constructeur avec injection des dépendances
     * 
     * @param jwtService            Service pour les opérations JWT (génération,
     *                              validation, extraction)
     * @param utilisateurRepository Repository pour accéder aux données utilisateur
     */
    public JwtAuthenticationFilter(JwtService jwtService, UtilisateurRepository utilisateurRepository) {
        this.jwtService = jwtService;
        this.utilisateurRepository = utilisateurRepository;
    }

    /**
     * Méthode principale qui intercepte et traite chaque requête HTTP
     * 
     * @param request     La requête HTTP entrante
     * @param response    La réponse HTTP sortante
     * @param filterChain le filtre dit "J’ai fini mon travail, passe la requête au
     *                    filtre suivant" : filterChain.doFilter(request, response);
     */
    @Override
    protected void doFilterInternal(HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain) throws ServletException, IOException {

        // ============================================================================
        // ÉTAPE 0 : IGNORER LES ROUTES PUBLIQUES
        // ============================================================================

        // Récupérer le chemin de la requête
        String requestPath = request.getRequestURI();

        // Si la requête concerne une route publique, ne pas appliquer le filtre JWT
        if (requestPath.startsWith("/auth/") ||
                requestPath.startsWith("/images/") ||
                requestPath.startsWith("/static/")) {
            filterChain.doFilter(request, response);
            return;
        }

        // ============================================================================
        // ÉTAPE 1 : EXTRACTION DU TOKEN JWT DU HEADER AUTHORIZATION
        // ============================================================================

        // Récupérer le header "Authorization" de la requête
        // Format attendu : "Bearer <token_jwt>"
        final String authHeader = request.getHeader("Authorization");
        final String jwt;
        final String email;

        // Vérifier si le header Authorization est présent et commence par "Bearer "
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            // Si pas de token JWT, passer la requête au filtre suivant sans
            // authentification
            filterChain.doFilter(request, response);
            return; // Arrêter le traitement de ce filtre
        }

        // Extraire le token JWT en supprimant le préfixe "Bearer " (7 caractères)
        jwt = authHeader.substring(7);

        // Extraire l'email contenu dans le token JWT
        email = jwtService.extractEmail(jwt);

        // ============================================================================
        // ÉTAPE 2 : VALIDATION DU TOKEN ET DE L'UTILISATEUR
        // ============================================================================

        // Vérifier si :
        // - Un email a été extrait du token
        // - Aucune authentification n'est déjà présente dans le contexte de sécurité
        // (Évite de ré-authentifier un utilisateur déjà authentifié)
        if (email != null && SecurityContextHolder.getContext().getAuthentication() == null) {

            // Rechercher l'utilisateur dans la base de données par son email
            Optional<Utilisateur> userOpt = utilisateurRepository.findByEmail(email);

            // Vérifier si :
            // - L'utilisateur existe dans la base de données
            // - Le token JWT est valide (non expiré et signature correcte)
            if (userOpt.isPresent() && jwtService.isTokenValid(jwt, email)) {

                // ============================================================================
                // ÉTAPE 3 : CRÉATION DE L'OBJET D'AUTHENTIFICATION SPRING SECURITY
                // ============================================================================

                // Créer un token d'authentification Spring Security contenant :
                // - L'utilisateur authentifié (principal)
                // - Aucune credential (mot de passe) pour des raisons de sécurité
                // - Les autorités/rôles de l'utilisateur
                // c'est un Objet Spring Security qui représente une authentification

                Utilisateur user = userOpt.get();

                // Créer les autorités (rôles) pour Spring Security
                // Spring Security nécessite le préfixe "ROLE_" pour les rôles
                var authorities = Collections.singletonList(
                        new org.springframework.security.core.authority.SimpleGrantedAuthority(
                                "ROLE_" + user.getRole().name()));

                UsernamePasswordAuthenticationToken authToken = new UsernamePasswordAuthenticationToken(
                        user, // L'utilisateur comme principal
                        null, // Pas de credentials pour sécurité, Le mot de passe est déjà vérifié au login
                        authorities // Les rôles de l'utilisateur (CLIENT, ADMIN, etc.)
                );

                // Ajouter des détails sur la requête (adresse IP, ID, etc.)
                // setDetails() : il stocke dans le token un objet WebAuthenticationDetails
                // contenant, par exemple, l’IP du client et le nom de l’hôte
                authToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));

                // ============================================================================
                // ÉTAPE 4 : CONFIGURATION DU CONTEXTE DE SÉCURITÉ SPRING
                // ============================================================================

                // Placer l'authentification dans le contexte de sécurité Spring
                // Cela permet à Spring Security de savoir que l'utilisateur est authentifié
                // pour le reste de la requête et pour les accès sécurisés
                SecurityContextHolder.getContext().setAuthentication(authToken); // c'est l'objet qu'on a utilise dans
                                                                                 // panierController
            }
        }

        // ============================================================================
        // ÉTAPE 5 : CONTINUER LE TRAITEMENT DE LA REQUÊTE
        // ============================================================================

        // Passer la requête (authentifiée ou non) au filtre suivant dans la chaîne
        filterChain.doFilter(request, response);
    }
}