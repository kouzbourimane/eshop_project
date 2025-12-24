package com.eshop.eshop.controller;

import com.eshop.eshop.model.Produit;
import com.eshop.eshop.service.ProduitService;

import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.UUID;
import java.util.List;

@RestController
@RequestMapping("/api/produits")
@CrossOrigin("*") // Permet React d'accéder à l'API
public class ProduitController {

    private final ProduitService produitService;

    public ProduitController(ProduitService produitService) {
        this.produitService = produitService;
    }

    // GET ALL PRODUITS
    @GetMapping
    public List<Produit> getAll() {
        return produitService.getAllProducts();
    }

    // GET PRODUIT BY ID
    @GetMapping("/{id}")
    public Produit getById(@PathVariable Long id) {
        return produitService.getProductById(id);
    }

    // FILTER BY CATEGORY
    @GetMapping("/categorie/{nom}")
    public List<Produit> getByCategory(@PathVariable String nom) {
        return produitService.filterByCategory(nom);
    }

    // FILTER BY PRICE RANGE
    @GetMapping("/prix")
    public List<Produit> getByPrice(
            @RequestParam Double min,
            @RequestParam Double max) {
        return produitService.filterByPrice(min, max);
    }

    // ADD / EDIT PRODUCT (pour l'admin)
    @PostMapping
    @org.springframework.security.access.prepost.PreAuthorize("hasRole('ADMIN')")
    public Produit saveProduct(
            @RequestPart("produit") Produit produit,
            @RequestPart(value = "image", required = false) MultipartFile image) throws IOException {

        if (image != null && !image.isEmpty()) {
            // Sauvegarder l'image
            String filename = UUID.randomUUID().toString() + "_" + image.getOriginalFilename();
            Path path = Paths.get("src/main/resources/static/images/" + filename);
            Files.createDirectories(path.getParent());
            Files.write(path, image.getBytes());

            produit.setImageUrl(filename);
        }

        return produitService.saveProduct(produit);
    }

    // DELETE PRODUCT
    @DeleteMapping("/{id}")
    @org.springframework.security.access.prepost.PreAuthorize("hasRole('ADMIN')")
    public void deleteProduct(@PathVariable Long id) {
        produitService.deleteProduct(id);
    }

    // SEARCH PRODUCTS
    @GetMapping("/search")
    public List<Produit> searchProducts(@RequestParam String q) {
        return produitService.searchProducts(q);
    }
}
