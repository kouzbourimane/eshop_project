package com.eshop.eshop.dto;

public class AddToPanierRequest {
    private Long produitId;
    private Integer quantite;

    public AddToPanierRequest() {
    }

    public AddToPanierRequest(Long produitId, Integer quantite) {
        this.produitId = produitId;
        this.quantite = quantite;
    }

    public Long getProduitId() {
        return produitId;
    }

    public void setProduitId(Long produitId) {
        this.produitId = produitId;
    }

    public Integer getQuantite() {
        return quantite;
    }

    public void setQuantite(Integer quantite) {
        this.quantite = quantite;
    }
}
