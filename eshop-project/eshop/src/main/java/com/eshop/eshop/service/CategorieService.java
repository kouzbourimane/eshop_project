package com.eshop.eshop.service;

import com.eshop.eshop.dto.CategorieDto;
import com.eshop.eshop.dto.CategorieResponse;
import com.eshop.eshop.model.Categorie;
import com.eshop.eshop.repository.CategorieRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class CategorieService {

    private final CategorieRepository categorieRepository;

    public CategorieService(CategorieRepository categorieRepository) {
        this.categorieRepository = categorieRepository;
    }

    /**
     * Récupérer toutes les catégories avec le nombre de produits
     */
    public List<CategorieResponse> getAllCategories() {
        return categorieRepository.findAll().stream()
                .map(categorie -> new CategorieResponse(
                        categorie.getIdCategorie(),
                        categorie.getNom(),
                        categorie.getDescription(),
                        categorie.getProduits() != null ? categorie.getProduits().size() : 0))
                .collect(Collectors.toList());
    }

    /**
     * Récupérer une catégorie par ID
     */
    public Categorie getCategorieById(Long id) {
        return categorieRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Catégorie introuvable avec l'ID : " + id));
    }

    /**
     * Créer une nouvelle catégorie
     */
    @Transactional
    public CategorieResponse createCategorie(CategorieDto dto) {
        // Vérifier si une catégorie avec le même nom existe déjà
        if (categorieRepository.findAll().stream()
                .anyMatch(c -> c.getNom().equalsIgnoreCase(dto.getNom()))) {
            throw new RuntimeException("Une catégorie avec ce nom existe déjà !");
        }

        Categorie categorie = new Categorie();
        categorie.setNom(dto.getNom());
        categorie.setDescription(dto.getDescription());

        Categorie saved = categorieRepository.save(categorie);

        return new CategorieResponse(
                saved.getIdCategorie(),
                saved.getNom(),
                saved.getDescription(),
                0);
    }

    /**
     * Modifier une catégorie existante
     */
    @Transactional
    public CategorieResponse updateCategorie(Long id, CategorieDto dto) {
        Categorie categorie = getCategorieById(id);

        // Vérifier si le nouveau nom n'est pas déjà utilisé par une autre catégorie
        if (categorieRepository.findAll().stream()
                .anyMatch(c -> !c.getIdCategorie().equals(id) && c.getNom().equalsIgnoreCase(dto.getNom()))) {
            throw new RuntimeException("Une autre catégorie avec ce nom existe déjà !");
        }

        categorie.setNom(dto.getNom());
        categorie.setDescription(dto.getDescription());

        Categorie updated = categorieRepository.save(categorie);

        return new CategorieResponse(
                updated.getIdCategorie(),
                updated.getNom(),
                updated.getDescription(),
                updated.getProduits() != null ? updated.getProduits().size() : 0);
    }

    /**
     * Supprimer une catégorie
     * Vérifie d'abord si des produits utilisent cette catégorie
     */
    @Transactional
    public void deleteCategorie(Long id) {
        Categorie categorie = getCategorieById(id);

        // Vérifier si des produits utilisent cette catégorie
        if (categorie.getProduits() != null && !categorie.getProduits().isEmpty()) {
            throw new RuntimeException(
                    "Impossible de supprimer cette catégorie. " +
                            categorie.getProduits().size() + " produit(s) l'utilisent encore.");
        }

        categorieRepository.delete(categorie);
    }
}
