package com.eshop.eshop.model;

import com.eshop.eshop.model.enumeration.*;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "commande")
public class Commande {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Utilisateur getUtilisateur() {
        return utilisateur;
    }

    public void setUtilisateur(Utilisateur utilisateur) {
        this.utilisateur = utilisateur;
    }

    public LocalDateTime getDateCommande() {
        return dateCommande;
    }

    public void setDateCommande(LocalDateTime dateCommande) {
        this.dateCommande = dateCommande;
    }

    public StatutCommande getStatut() {
        return statut;
    }

    public void setStatut(StatutCommande statut) {
        this.statut = statut;
    }

    public Double getTotal() {
        return total;
    }

    public void setTotal(Double total) {
        this.total = total;
    }

    public String getAdresseLivraison() {
        return adresseLivraison;
    }

    public void setAdresseLivraison(String adresseLivraison) {
        this.adresseLivraison = adresseLivraison;
    }

    public String getTelephone() {
        return telephone;
    }

    public void setTelephone(String telephone) {
        this.telephone = telephone;
    }

    public List<CommandeItems> getCommandeItems() {
        return commandeItems;
    }

    public void setCommandeItems(List<CommandeItems> commandeItems) {
        this.commandeItems = commandeItems;
    }

    public Payment getPayment() {
        return payment;
    }

    public void setPayment(Payment payment) {
        this.payment = payment;
    }

    @ManyToOne
    @JoinColumn(name = "utilisateur_id")
    @JsonIgnore // Ignorer pour éviter les boucles infinies
    private Utilisateur utilisateur;

    private LocalDateTime dateCommande = LocalDateTime.now();

    @Enumerated(EnumType.STRING)
    @Column(name = "statut", length = 32)
    private StatutCommande statut = StatutCommande.EN_ATTENTE;

    private Double total;

    private String adresseLivraison;

    private String telephone;

    @OneToMany(mappedBy = "commande", cascade = CascadeType.ALL)
    private List<CommandeItems> commandeItems;

    @OneToOne(mappedBy = "commande", cascade = CascadeType.ALL)
    private Payment payment;

    // Getters et setters
}
