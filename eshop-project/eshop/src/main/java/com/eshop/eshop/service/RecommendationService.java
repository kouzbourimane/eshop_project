package com.eshop.eshop.service;

import com.eshop.eshop.dto.ProduitRecommande;
import com.eshop.eshop.repository.CommandeItemsRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class RecommendationService {

    private final CommandeItemsRepository commandeItemsRepository;

    public RecommendationService(CommandeItemsRepository commandeItemsRepository) {
        this.commandeItemsRepository = commandeItemsRepository;
    }

    /**
     * Récupère les 15 produits les plus vendus
     * 
     * @return Liste des 15 produits les plus vendus avec leur quantité totale
     *         vendue
     */
    public List<ProduitRecommande> getTop15BestSellingProducts() {

        // Récupérer les résultats de la requête
        List<Object[]> results = commandeItemsRepository.findTop15BestSellingProducts();

        // Convertir les résultats en DTO et limiter à 15
        return results.stream()
                .limit(15)
                .map(result -> new ProduitRecommande(
                        (Long) result[0], // produitId
                        (String) result[1], // nom
                        (Double) result[2], // prix
                        (String) result[3], // imageUrl
                        (Long) result[4] // quantiteVendue
                ))
                .collect(Collectors.toList());
    }
}
