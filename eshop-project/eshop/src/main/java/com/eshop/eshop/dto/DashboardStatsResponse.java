package com.eshop.eshop.dto;

import java.util.List;

public class DashboardStatsResponse {

    // Order statistics
    private Long totalCommandes;
    private Long commandesEnAttente;
    private Long commandesConfirmees;
    private Long commandesAnnulees;

    // Revenue statistics
    private Double revenuTotal;
    private Double revenuJour;
    private Double revenuSemaine;
    private Double revenuMois;

    // Product statistics
    private List<ProduitEnRupture> produitsEnRupture;
    private List<TopProduit> topProduits;

    // User statistics
    private Long totalClients;

    // Nested classes
    public static class ProduitEnRupture {
        private Long id;
        private String nom;
        private String categorie;

        public ProduitEnRupture() {
        }

        public ProduitEnRupture(Long id, String nom, String categorie) {
            this.id = id;
            this.nom = nom;
            this.categorie = categorie;
        }

        public Long getId() {
            return id;
        }

        public void setId(Long id) {
            this.id = id;
        }

        public String getNom() {
            return nom;
        }

        public void setNom(String nom) {
            this.nom = nom;
        }

        public String getCategorie() {
            return categorie;
        }

        public void setCategorie(String categorie) {
            this.categorie = categorie;
        }
    }

    public static class TopProduit {
        private Long id;
        private String nom;
        private Long quantiteVendue;
        private Double revenuGenere;

        public TopProduit() {
        }

        public TopProduit(Long id, String nom, Long quantiteVendue, Double revenuGenere) {
            this.id = id;
            this.nom = nom;
            this.quantiteVendue = quantiteVendue;
            this.revenuGenere = revenuGenere;
        }

        public Long getId() {
            return id;
        }

        public void setId(Long id) {
            this.id = id;
        }

        public String getNom() {
            return nom;
        }

        public void setNom(String nom) {
            this.nom = nom;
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
    }

    // Constructors
    public DashboardStatsResponse() {
    }

    // Getters and setters
    public Long getTotalCommandes() {
        return totalCommandes;
    }

    public void setTotalCommandes(Long totalCommandes) {
        this.totalCommandes = totalCommandes;
    }

    public Long getCommandesEnAttente() {
        return commandesEnAttente;
    }

    public void setCommandesEnAttente(Long commandesEnAttente) {
        this.commandesEnAttente = commandesEnAttente;
    }

    public Long getCommandesConfirmees() {
        return commandesConfirmees;
    }

    public void setCommandesConfirmees(Long commandesConfirmees) {
        this.commandesConfirmees = commandesConfirmees;
    }

    public Long getCommandesAnnulees() {
        return commandesAnnulees;
    }

    public void setCommandesAnnulees(Long commandesAnnulees) {
        this.commandesAnnulees = commandesAnnulees;
    }

    public Double getRevenuTotal() {
        return revenuTotal;
    }

    public void setRevenuTotal(Double revenuTotal) {
        this.revenuTotal = revenuTotal;
    }

    public Double getRevenuJour() {
        return revenuJour;
    }

    public void setRevenuJour(Double revenuJour) {
        this.revenuJour = revenuJour;
    }

    public Double getRevenuSemaine() {
        return revenuSemaine;
    }

    public void setRevenuSemaine(Double revenuSemaine) {
        this.revenuSemaine = revenuSemaine;
    }

    public Double getRevenuMois() {
        return revenuMois;
    }

    public void setRevenuMois(Double revenuMois) {
        this.revenuMois = revenuMois;
    }

    public List<ProduitEnRupture> getProduitsEnRupture() {
        return produitsEnRupture;
    }

    public void setProduitsEnRupture(List<ProduitEnRupture> produitsEnRupture) {
        this.produitsEnRupture = produitsEnRupture;
    }

    public List<TopProduit> getTopProduits() {
        return topProduits;
    }

    public void setTopProduits(List<TopProduit> topProduits) {
        this.topProduits = topProduits;
    }

    public Long getTotalClients() {
        return totalClients;
    }

    public void setTotalClients(Long totalClients) {
        this.totalClients = totalClients;
    }
}
