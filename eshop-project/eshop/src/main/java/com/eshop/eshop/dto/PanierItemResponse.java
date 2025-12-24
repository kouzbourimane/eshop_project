package com.eshop.eshop.dto;

import com.eshop.eshop.model.Produit;

public class PanierItemResponse {
    private Long id;
    private Produit produit;
    private Integer quantite;
    private Double prixUnitaire;
    private Double sousTotal;

    public PanierItemResponse() {
    }

    public PanierItemResponse(Long id, Produit produit, Integer quantite, Double prixUnitaire, Double sousTotal) {
        this.id = id;
        this.produit = produit;
        this.quantite = quantite;
        this.prixUnitaire = prixUnitaire;
        this.sousTotal = sousTotal;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Produit getProduit() {
        return produit;
    }

    public void setProduit(Produit produit) {
        this.produit = produit;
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
