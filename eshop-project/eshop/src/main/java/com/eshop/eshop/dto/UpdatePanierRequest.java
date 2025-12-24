package com.eshop.eshop.dto;

public class UpdatePanierRequest {
    private Integer quantite;

    public UpdatePanierRequest() {
    }

    public UpdatePanierRequest(Integer quantite) {
        this.quantite = quantite;
    }

    public Integer getQuantite() {
        return quantite;
    }

    public void setQuantite(Integer quantite) {
        this.quantite = quantite;
    }
}
