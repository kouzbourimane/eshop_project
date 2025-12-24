package com.eshop.eshop.controller;

import com.eshop.eshop.dto.ProduitRecommande;
import com.eshop.eshop.service.RecommendationService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/recommandations")
@CrossOrigin("*")
public class RecommendationController {

    private final RecommendationService recommendationService;

    public RecommendationController(RecommendationService recommendationService) {
        this.recommendationService = recommendationService;
    }

    /**
     * Récupérer les 15 produits les plus vendus
     * 
     * GET /api/recommandations/top-produits
     * 
     * @return Liste des 15 produits les plus vendus
     */
    @GetMapping("/top-produits")
    public ResponseEntity<List<ProduitRecommande>> getTopProducts() {
        List<ProduitRecommande> topProducts = recommendationService.getTop15BestSellingProducts();
        return ResponseEntity.ok(topProducts);
    }
}
