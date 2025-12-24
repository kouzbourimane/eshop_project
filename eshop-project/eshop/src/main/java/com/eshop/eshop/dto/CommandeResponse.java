package com.eshop.eshop.dto;

import java.time.LocalDateTime;
import java.util.List;

public class CommandeResponse {

    private Long commandeId;
    private LocalDateTime dateCommande;
    private String statut;
    private Double total;
    private List<CommandeItemDto> items;
    private String pdfUrl;

    // Constructeurs
    public CommandeResponse() {
    }
// CommandeItemDto est une classe interne qui represente un item de commande, c-a-d un produit
    public CommandeResponse(Long commandeId, LocalDateTime dateCommande, String statut,
            Double total, List<CommandeItemDto> items, String pdfUrl) {
        this.commandeId = commandeId;
        this.dateCommande = dateCommande;
        this.statut = statut;
        this.total = total;
        this.items = items;
        this.pdfUrl = pdfUrl;
    }

    // Getters et Setters
    public Long getCommandeId() {
        return commandeId;
    }

    public void setCommandeId(Long commandeId) {
        this.commandeId = commandeId;
    }

    public LocalDateTime getDateCommande() {
        return dateCommande;
    }

    public void setDateCommande(LocalDateTime dateCommande) {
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

    public List<CommandeItemDto> getItems() {
        return items;
    }

    public void setItems(List<CommandeItemDto> items) {
        this.items = items;
    }

    public String getPdfUrl() {
        return pdfUrl;
    }

    public void setPdfUrl(String pdfUrl) {
        this.pdfUrl = pdfUrl;
    }

    // Classe interne pour les items de commande
    public static class CommandeItemDto {
        private String nomProduit;
        private Integer quantite;
        private Double prixUnitaire;
        private Double sousTotal;

        public CommandeItemDto() {
        }

        public CommandeItemDto(String nomProduit, Integer quantite, Double prixUnitaire, Double sousTotal) {
            this.nomProduit = nomProduit;
            this.quantite = quantite;
            this.prixUnitaire = prixUnitaire;
            this.sousTotal = sousTotal;
        }

        public String getNomProduit() {
            return nomProduit;
        }

        public void setNomProduit(String nomProduit) {
            this.nomProduit = nomProduit;
        }

        public Integer getQuantite() {
            return quantite;
        }

        public void setQuantite(Integer quantite) {
            this.quantite = quantite;
        }

        public Double getPrixUnitaire() {
            return prixUnitaire;
        }

        public void setPrixUnitaire(Double prixUnitaire) {
            this.prixUnitaire = prixUnitaire;
        }

        public Double getSousTotal() {
            return sousTotal;
        }

        public void setSousTotal(Double sousTotal) {
            this.sousTotal = sousTotal;
        }
    }
}
