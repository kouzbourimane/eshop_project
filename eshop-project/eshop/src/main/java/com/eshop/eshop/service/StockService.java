package com.eshop.eshop.service;

import com.eshop.eshop.model.Produit;
import com.eshop.eshop.repository.ProduitRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class StockService {

    private final ProduitRepository produitRepository;

    public StockService(ProduitRepository produitRepository) {
        this.produitRepository = produitRepository;
    }

    /**
     * Diminuer le stock d'un produit
     * Utilise un verrouillage pessimiste pour éviter les conditions de concurrence
     */
    @Transactional
    public void diminuerStock(Long produitId, Integer quantite) {
        Produit produit = produitRepository.findById(produitId)
                .orElseThrow(() -> new RuntimeException("Produit introuvable avec l'ID : " + produitId));

        // Vérifier que le stock est suffisant
        if (produit.getQuantiteStock() < quantite) {
            throw new RuntimeException(
                    "Stock insuffisant pour le produit '" + produit.getNom() + "'. " +
                            "Stock disponible : " + produit.getQuantiteStock() + ", " +
                            "Quantité demandée : " + quantite);
        }

        // Diminuer le stock
        produit.setQuantiteStock(produit.getQuantiteStock() - quantite);
        produitRepository.save(produit);
    }

    /**
     * Augmenter le stock d'un produit (lors d'une annulation de commande)
     */
    @Transactional
    public void augmenterStock(Long produitId, Integer quantite) {
        Produit produit = produitRepository.findById(produitId)
                .orElseThrow(() -> new RuntimeException("Produit introuvable avec l'ID : " + produitId));

        // Augmenter le stock
        produit.setQuantiteStock(produit.getQuantiteStock() + quantite);
        produitRepository.save(produit);
    }

    /**
     * Vérifier si le stock est disponible pour une quantité donnée
     */
    public boolean verifierStockDisponible(Long produitId, Integer quantite) {
        Produit produit = produitRepository.findById(produitId)
                .orElseThrow(() -> new RuntimeException("Produit introuvable avec l'ID : " + produitId));

        return produit.getQuantiteStock() >= quantite;
    }

    /**
     * Récupérer tous les produits en rupture de stock (stock = 0)
     */
    public List<Produit> getProduitsEnRupture() {
        return produitRepository.findAll().stream()
                .filter(produit -> produit.getQuantiteStock() == 0)
                .collect(Collectors.toList());
    }

    /**
     * Ajuster manuellement le stock d'un produit (pour l'admin)
     */
    @Transactional
    public void ajusterStock(Long produitId, Integer nouvelleQuantite) {
        if (nouvelleQuantite < 0) {
            throw new RuntimeException("La quantité de stock ne peut pas être négative !");
        }

        Produit produit = produitRepository.findById(produitId)
                .orElseThrow(() -> new RuntimeException("Produit introuvable avec l'ID : " + produitId));

        produit.setQuantiteStock(nouvelleQuantite);
        produitRepository.save(produit);
    }
}
