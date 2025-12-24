package com.eshop.eshop.dto;

public class StatistiquesCommandesResponse {

    private Long totalCommandes;
    private Long commandesEnAttente;
    private Long commandesConfirmees;
    private Long commandesAnnulees;
    private Long commandesLivrees;
    private Double revenuTotal;
    private Double revenuJour;
    private Double revenuSemaine;
    private Double revenuMois;

    // Constructors
    public StatistiquesCommandesResponse() {
    }

    public StatistiquesCommandesResponse(Long totalCommandes, Long commandesEnAttente,
            Long commandesConfirmees, Long commandesAnnulees,
            Long commandesLivrees, Double revenuTotal,
            Double revenuJour, Double revenuSemaine, Double revenuMois) {
        this.totalCommandes = totalCommandes;
        this.commandesEnAttente = commandesEnAttente;
        this.commandesConfirmees = commandesConfirmees;
        this.commandesAnnulees = commandesAnnulees;
        this.commandesLivrees = commandesLivrees;
        this.revenuTotal = revenuTotal;
        this.revenuJour = revenuJour;
        this.revenuSemaine = revenuSemaine;
        this.revenuMois = revenuMois;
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

    public Long getCommandesLivrees() {
        return commandesLivrees;
    }

    public void setCommandesLivrees(Long commandesLivrees) {
        this.commandesLivrees = commandesLivrees;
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
}
