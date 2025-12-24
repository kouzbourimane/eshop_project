package com.eshop.eshop.service;

import com.eshop.eshop.model.Produit;
import com.eshop.eshop.repository.ProduitRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProduitService {

    private final ProduitRepository produitRepository;

    public ProduitService(ProduitRepository produitRepository) {
        this.produitRepository = produitRepository;
    }

    public List<Produit> getAllProducts() {
        return produitRepository.findAll();
    }

    public Produit getProductById(Long id) {
        return produitRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Produit introuvable !"));
    }

    public List<Produit> filterByCategory(String category) {
        return produitRepository.findByCategorie_Nom(category);
    }

    public List<Produit> filterByPrice(Double min, Double max) {
        return produitRepository.findByPrixBetween(min, max);
    }

    public Produit saveProduct(Produit produit) {
        return produitRepository.save(produit);
    }

    public void deleteProduct(Long id) {
        if (!produitRepository.existsById(id)) {
            throw new RuntimeException("Produit introuvable pour suppression !");
        }
        produitRepository.deleteById(id);
    }

    public List<Produit> searchProducts(String keyword) {
        if (keyword == null || keyword.trim().isEmpty()) {
            return getAllProducts(); // Si recherche vide, retourner tous les produits
        }
        return produitRepository.searchByKeyword(keyword.trim());
    }
}
