package com.eshop.eshop.controller;

import com.eshop.eshop.dto.AddToPanierRequest;
import com.eshop.eshop.dto.PanierResponse;
import com.eshop.eshop.dto.UpdatePanierRequest;
import com.eshop.eshop.service.PanierService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/panier")
@CrossOrigin("*")
public class PanierController {

    private final PanierService panierService;

    public PanierController(PanierService panierService) {
        this.panierService = panierService;
    }

    // ===============================
    // Récupérer le panier de l'utilisateur connecté
    // ===============================
    @GetMapping
    public ResponseEntity<PanierResponse> getPanier(Authentication authentication) {
        Long userId = getUserIdFromAuth(authentication);
        PanierResponse panier = panierService.getPanier(userId);
        return ResponseEntity.ok(panier);
    }

    // ===============================
    // Ajouter un produit au panier
    // ===============================
    @PostMapping("/add")
    public ResponseEntity<PanierResponse> addToPanier(
            @RequestBody AddToPanierRequest request,
            Authentication authentication) {
        Long userId = getUserIdFromAuth(authentication);
        PanierResponse panier = panierService.addToPanier(userId, request);
        return ResponseEntity.ok(panier);
    }

    // ===============================
    // Modifier la quantité d'un item
    // ===============================
    @PutMapping("/update/{id}")
    public ResponseEntity<PanierResponse> updateQuantite(
            @PathVariable Long id,
            @RequestBody UpdatePanierRequest request,
            Authentication authentication) {
        Long userId = getUserIdFromAuth(authentication);
        PanierResponse panier = panierService.updateQuantite(userId, id, request.getQuantite());
        return ResponseEntity.ok(panier);
    }

    // ===============================
    // Retirer un item du panier
    // ===============================
    @DeleteMapping("/remove/{id}")
    public ResponseEntity<PanierResponse> removeFromPanier(
            @PathVariable Long id,
            Authentication authentication) {
        Long userId = getUserIdFromAuth(authentication);
        PanierResponse panier = panierService.removeFromPanier(userId, id);
        return ResponseEntity.ok(panier);
    }

    // ===============================
    // Vider complètement le panier
    // ===============================
    @DeleteMapping("/clear")
    public ResponseEntity<Void> clearPanier(Authentication authentication) {
        Long userId = getUserIdFromAuth(authentication);
        panierService.clearPanier(userId);
        return ResponseEntity.ok().build(); // le build est necessaire lorsqu'on met pas de corps de reponse
    }

    // ===============================
    // MÉTHODE UTILITAIRE
    // ===============================
    // Extraire l'ID utilisateur depuis le JWT (via l'utilisateur authentifié)
    private Long getUserIdFromAuth(Authentication authentication) { // Authentication est fourni par Spring Security
                                                                    // pour chaque requête protégée, Authentication
                                                                    // represente l'authentification du use courant,
                                                                    // clique sur Authentication pour voir sa definition
        // L'utilisateur est déjà dans le principal de l'authentification
        // (mis par le JwtAuthenticationFilter)
        com.eshop.eshop.model.Utilisateur user = (com.eshop.eshop.model.Utilisateur) authentication.getPrincipal();
        return user.getIdUtilisateur();
    }
}
