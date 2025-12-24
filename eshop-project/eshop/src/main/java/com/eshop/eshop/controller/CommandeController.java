package com.eshop.eshop.controller;

import com.eshop.eshop.dto.CommandeResponse;
import com.eshop.eshop.dto.CreateCommandeRequest;
import com.eshop.eshop.service.CommandeService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/commandes")
@CrossOrigin("*")
public class CommandeController {

    private final CommandeService commandeService;

    public CommandeController(CommandeService commandeService) {
        this.commandeService = commandeService;
    }

    /**
     * Valider la commande (convertir le panier en commande)
     * 
     * POST /api/commandes/valider
     * Body: { "adresseLivraison": "...", "telephone": "..." }
     * 
     * @return CommandeResponse avec l'ID de la commande et l'URL du PDF
     */
    @PostMapping("/valider")
    public ResponseEntity<CommandeResponse> validerCommande(
            @RequestBody CreateCommandeRequest request,
            Authentication authentication) {

        // Extraire l'ID utilisateur depuis l'authentification
        Long userId = getUserIdFromAuth(authentication);

        // Valider la commande
        CommandeResponse response = commandeService.validerCommande(userId, request);

        return ResponseEntity.ok(response);
    }

    /**
     * Extraire l'ID utilisateur depuis l'authentification JWT
     */
    private Long getUserIdFromAuth(Authentication authentication) {
        com.eshop.eshop.model.Utilisateur user = (com.eshop.eshop.model.Utilisateur) authentication.getPrincipal();
        return user.getIdUtilisateur();
    }
}
