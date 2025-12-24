package com.eshop.eshop.controller;

import com.eshop.eshop.dto.CategorieDto;
import com.eshop.eshop.dto.CategorieResponse;
import com.eshop.eshop.model.Categorie;
import com.eshop.eshop.service.CategorieService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/categories")
@CrossOrigin("*")
public class CategorieController {

    private final CategorieService categorieService;

    public CategorieController(CategorieService categorieService) {
        this.categorieService = categorieService;
    }

    /**
     * GET /api/categories
     * Récupérer toutes les catégories
     */
    @GetMapping
    public ResponseEntity<List<CategorieResponse>> getAllCategories() {
        List<CategorieResponse> categories = categorieService.getAllCategories();
        return ResponseEntity.ok(categories);
    }

    /**
     * GET /api/categories/{id}
     * Récupérer une catégorie par ID
     */
    @GetMapping("/{id}")
    public ResponseEntity<Categorie> getCategorieById(@PathVariable Long id) {
        Categorie categorie = categorieService.getCategorieById(id);
        return ResponseEntity.ok(categorie);
    }

    /**
     * POST /api/categories
     * Créer une nouvelle catégorie (ADMIN uniquement)
     */
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<CategorieResponse> createCategorie(@RequestBody CategorieDto dto) {
        CategorieResponse response = categorieService.createCategorie(dto);
        return ResponseEntity.ok(response);
    }

    /**
     * PUT /api/categories/{id}
     * Modifier une catégorie (ADMIN uniquement)
     */
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<CategorieResponse> updateCategorie(
            @PathVariable Long id,
            @RequestBody CategorieDto dto) {
        CategorieResponse response = categorieService.updateCategorie(id, dto);
        return ResponseEntity.ok(response);
    }

    /**
     * DELETE /api/categories/{id}
     * Supprimer une catégorie (ADMIN uniquement)
     */
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteCategorie(@PathVariable Long id) {
        categorieService.deleteCategorie(id);
        return ResponseEntity.ok().build();
    }
}
