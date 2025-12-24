package com.eshop.eshop.dto;

import java.util.List;

public class PanierResponse {
    private List<PanierItemResponse> items;
    private Double totalPanier;

    public PanierResponse() {
    }

    public PanierResponse(List<PanierItemResponse> items, Double totalPanier) {
        this.items = items;
        this.totalPanier = totalPanier;
    }

    public List<PanierItemResponse> getItems() {
        return items;
    }

    public void setItems(List<PanierItemResponse> items) {
        this.items = items;
    }

    public Double getTotalPanier() {
        return totalPanier;
    }

    public void setTotalPanier(Double totalPanier) {
        this.totalPanier = totalPanier;
    }
}
