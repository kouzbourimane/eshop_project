package com.eshop.eshop.controller;

import com.eshop.eshop.dto.CommandeDetailsResponse;
import com.eshop.eshop.dto.StatistiquesCommandesResponse;
import com.eshop.eshop.model.Commande;
import com.eshop.eshop.service.CommandeService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/admin/commandes")
@CrossOrigin("*")
@PreAuthorize("hasRole('ADMIN')")
public class AdminCommandeController {

    private final CommandeService commandeService;

    public AdminCommandeController(CommandeService commandeService) {
        this.commandeService = commandeService;
    }

    /**
     * GET /api/admin/commandes
     * Récupérer toutes les commandes (tous utilisateurs)
     */
    @GetMapping
    public ResponseEntity<List<CommandeResponse>> getAllCommandes() {
        List<Commande> commandes = commandeService.getAllCommandes();

        List<CommandeResponse> response = commandes.stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());

        return ResponseEntity.ok(response);
    }

    /**
     * GET /api/admin/commandes/{id}
     * Récupérer les détails complets d'une commande
     */
    @GetMapping("/{id}")
    public ResponseEntity<CommandeDetailsResponse> getCommandeDetails(@PathVariable Long id) {
        CommandeDetailsResponse response = commandeService.getCommandeDetails(id);
        return ResponseEntity.ok(response);
    }

    /**
     * PUT /api/admin/commandes/{id}/confirmer
     * Confirmer une commande (diminue le stock)
     */
    @PutMapping("/{id}/confirmer")
    public ResponseEntity<MessageResponse> confirmerCommande(@PathVariable Long id) {
        try {
            commandeService.confirmerCommande(id);
            return ResponseEntity.ok(new MessageResponse("Commande confirmée avec succès. Le stock a été mis à jour."));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(new MessageResponse(e.getMessage()));
        }
    }

    /**
     * PUT /api/admin/commandes/{id}/annuler
     * Annuler une commande (restaure le stock)
     */
    @PutMapping("/{id}/annuler")
    public ResponseEntity<MessageResponse> annulerCommande(@PathVariable Long id) {
        try {
            commandeService.annulerCommande(id);
            return ResponseEntity.ok(new MessageResponse("Commande annulée avec succès. Le stock a été restauré."));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(new MessageResponse(e.getMessage()));
        }
    }

    /**
     * PUT /api/admin/commandes/{id}/livrer
     * Marquer une commande comme livrée
     */
    @PutMapping("/{id}/livrer")
    public ResponseEntity<MessageResponse> livrerCommande(@PathVariable Long id) {
        try {
            commandeService.livrerCommande(id);
            return ResponseEntity.ok(new MessageResponse("Commande marquée comme livrée avec succès."));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(new MessageResponse(e.getMessage()));
        }
    }

    /**
     * GET /api/admin/commandes/statistiques
     * Récupérer les statistiques des commandes
     */
    @GetMapping("/statistiques")
    public ResponseEntity<StatistiquesCommandesResponse> getStatistiques() {
        StatistiquesCommandesResponse stats = commandeService.getStatistiquesCommandes();
        return ResponseEntity.ok(stats);
    }

    // Helper method to convert Commande to simplified response
    private CommandeResponse convertToResponse(Commande commande) {
        CommandeResponse response = new CommandeResponse();
        response.setId(commande.getId());
        response.setDateCommande(commande.getDateCommande());
        response.setStatut(commande.getStatut().toString());
        response.setTotal(commande.getTotal());
        response.setClientNom(commande.getUtilisateur().getNom() + " " + commande.getUtilisateur().getPrenom());
        response.setClientEmail(commande.getUtilisateur().getEmail());
        response.setNombreArticles(commande.getCommandeItems().size());
        return response;
    }

    // Inner class for simplified command list response
    public static class CommandeResponse {
        private Long id;
        private java.time.LocalDateTime dateCommande;
        private String statut;
        private Double total;
        private String clientNom;
        private String clientEmail;
        private Integer nombreArticles;

        // Getters and setters
        public Long getId() {
            return id;
        }

        public void setId(Long id) {
            this.id = id;
        }

        public java.time.LocalDateTime getDateCommande() {
            return dateCommande;
        }

        public void setDateCommande(java.time.LocalDateTime dateCommande) {
            this.dateCommande = dateCommande;
        }

        public String getStatut() {
            return statut;
        }

        public void setStatut(String statut) {
            this.statut = statut;
        }

        public Double getTotal() {
            return total;
        }

        public void setTotal(Double total) {
            this.total = total;
        }

        public String getClientNom() {
            return clientNom;
        }

        public void setClientNom(String clientNom) {
            this.clientNom = clientNom;
        }

        public String getClientEmail() {
            return clientEmail;
        }

        public void setClientEmail(String clientEmail) {
            this.clientEmail = clientEmail;
        }

        public Integer getNombreArticles() {
            return nombreArticles;
        }

        public void setNombreArticles(Integer nombreArticles) {
            this.nombreArticles = nombreArticles;
        }
    }

    // Inner class for message responses
    public static class MessageResponse {
        private String message;

        public MessageResponse(String message) {
            this.message = message;
        }

        public String getMessage() {
            return message;
        }

        public void setMessage(String message) {
            this.message = message;
        }
    }
}
