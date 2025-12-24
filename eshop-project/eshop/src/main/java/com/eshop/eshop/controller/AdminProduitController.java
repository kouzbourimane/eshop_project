package com.eshop.eshop.controller;

import com.eshop.eshop.model.Produit;
import com.eshop.eshop.repository.ProduitRepository;
import com.eshop.eshop.service.StockService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/produits")
@CrossOrigin("*")
@PreAuthorize("hasRole('ADMIN')")
public class AdminProduitController {

    private final ProduitRepository produitRepository;
    private final StockService stockService;

    public AdminProduitController(ProduitRepository produitRepository, StockService stockService) {
        this.produitRepository = produitRepository;
        this.stockService = stockService;
    }

    /**
     * PUT /api/admin/produits/{id}/stock
     * Ajuster manuellement le stock d'un produit
     */
    @PutMapping("/{id}/stock")
    public ResponseEntity<MessageResponse> ajusterStock(
            @PathVariable Long id,
            @RequestBody StockRequest request) {
        try {
            stockService.ajusterStock(id, request.getQuantite());
            return ResponseEntity.ok(new MessageResponse("Stock mis à jour avec succès."));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(new MessageResponse(e.getMessage()));
        }
    }

    /**
     * PUT /api/admin/produits/{id}/toggle-actif
     * Activer/Désactiver un produit
     */
    @PutMapping("/{id}/toggle-actif")
    public ResponseEntity<MessageResponse> toggleActif(@PathVariable Long id) {
        try {
            Produit produit = produitRepository.findById(id)
                    .orElseThrow(() -> new RuntimeException("Produit introuvable avec l'ID : " + id));

            produit.setActif(!produit.getActif());
            produitRepository.save(produit);

            String message = produit.getActif() ? "Produit activé avec succès." : "Produit désactivé avec succès.";
            return ResponseEntity.ok(new MessageResponse(message));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(new MessageResponse(e.getMessage()));
        }
    }

    /**
     * GET /api/admin/produits/{id}/ventes
     * Récupérer l'historique des ventes d'un produit
     */
    @GetMapping("/{id}/ventes")
    public ResponseEntity<VentesResponse> getVentes(@PathVariable Long id) {
        try {
            Produit produit = produitRepository.findById(id)
                    .orElseThrow(() -> new RuntimeException("Produit introuvable avec l'ID : " + id));

            // Calculate total quantity sold from confirmed and delivered orders
            long quantiteVendue = produit.getCommandeItems().stream()
                    .filter(item -> {
                        var statut = item.getCommande().getStatut();
                        return statut == com.eshop.eshop.model.enumeration.StatutCommande.CONFIRMEE ||
                                statut == com.eshop.eshop.model.enumeration.StatutCommande.LIVREE;
                    })
                    .mapToLong(item -> item.getQuantite())
                    .sum();

            double revenuGenere = produit.getCommandeItems().stream()
                    .filter(item -> {
                        var statut = item.getCommande().getStatut();
                        return statut == com.eshop.eshop.model.enumeration.StatutCommande.CONFIRMEE ||
                                statut == com.eshop.eshop.model.enumeration.StatutCommande.LIVREE;
                    })
                    .mapToDouble(item -> item.getSousTotal())
                    .sum();

            VentesResponse response = new VentesResponse();
            response.setProduitId(produit.getId());
            response.setProduitNom(produit.getNom());
            response.setQuantiteVendue(quantiteVendue);
            response.setRevenuGenere(revenuGenere);
            response.setStockActuel(produit.getQuantiteStock());

            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    // Inner classes for requests and responses
    public static class StockRequest {
        private Integer quantite;

        public Integer getQuantite() {
            return quantite;
        }

        public void setQuantite(Integer quantite) {
            this.quantite = quantite;
        }
    }

    public static class VentesResponse {
        private Long produitId;
        private String produitNom;
        private Long quantiteVendue;
        private Double revenuGenere;
        private Integer stockActuel;

        public Long getProduitId() {
            return produitId;
        }

        public void setProduitId(Long produitId) {
            this.produitId = produitId;
        }

        public String getProduitNom() {
            return produitNom;
        }

        public void setProduitNom(String produitNom) {
            this.produitNom = produitNom;
        }

        public Long getQuantiteVendue() {
            return quantiteVendue;
        }

        public void setQuantiteVendue(Long quantiteVendue) {
            this.quantiteVendue = quantiteVendue;
        }

        public Double getRevenuGenere() {
            return revenuGenere;
        }

        public void setRevenuGenere(Double revenuGenere) {
            this.revenuGenere = revenuGenere;
        }

        public Integer getStockActuel() {
            return stockActuel;
        }

        public void setStockActuel(Integer stockActuel) {
            this.stockActuel = stockActuel;
        }
    }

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
