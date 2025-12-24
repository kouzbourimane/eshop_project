package com.eshop.eshop.dto;

public class ProduitRecommande {

    private Long produitId;
    private String nom;
    private Double prix;
    private String imageUrl;
    private Long quantiteVendue;

    // Constructeur
    public ProduitRecommande(Long produitId, String nom, Double prix, String imageUrl, Long quantiteVendue) {
        this.produitId = produitId;
        this.nom = nom;
        this.prix = prix;
        this.imageUrl = imageUrl;
        this.quantiteVendue = quantiteVendue;
    }

    // Getters et Setters
    public Long getProduitId() {
        return produitId;
    }

    public void setProduitId(Long produitId) {
        this.produitId = produitId;
    }

    public String getNom() {
        return nom;
    }

    public void setNom(String nom) {
        this.nom = nom;
    }

    public Double getPrix() {
        return prix;
    }

    public void setPrix(Double prix) {
        this.prix = prix;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public Long getQuantiteVendue() {
        return quantiteVendue;
    }

    public void setQuantiteVendue(Long quantiteVendue) {
        this.quantiteVendue = quantiteVendue;
    }
}
