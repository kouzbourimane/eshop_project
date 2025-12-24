package com.eshop.eshop.service;

import com.eshop.eshop.dto.AddToPanierRequest;
import com.eshop.eshop.dto.PanierItemResponse;
import com.eshop.eshop.dto.PanierResponse;
import com.eshop.eshop.model.PanierItem;
import com.eshop.eshop.model.Produit;
import com.eshop.eshop.model.Utilisateur;
import com.eshop.eshop.repository.PanierRepository;
import com.eshop.eshop.repository.ProduitRepository;
import com.eshop.eshop.repository.UtilisateurRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class PanierService {

    private final PanierRepository panierRepository;
    private final ProduitRepository produitRepository;
    private final UtilisateurRepository utilisateurRepository;

    public PanierService(PanierRepository panierRepository,
            ProduitRepository produitRepository,
            UtilisateurRepository utilisateurRepository) {
        this.panierRepository = panierRepository;
        this.produitRepository = produitRepository;
        this.utilisateurRepository = utilisateurRepository;
    }

    // ===============================
    // Ajouter un produit au panier
    // ===============================
    @Transactional
    public PanierResponse addToPanier(Long userId, AddToPanierRequest request) {
        // 1. Vérifier que l'utilisateur existe
        Utilisateur utilisateur = utilisateurRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Utilisateur introuvable !"));

        // 2. Vérifier que le produit existe et est actif
        Produit produit = produitRepository.findById(request.getProduitId())
                .orElseThrow(() -> new RuntimeException("Produit introuvable !"));

        if (!produit.getActif()) {
            throw new RuntimeException("Ce produit n'est plus disponible !");
        }

        // 3. Vérifier le stock disponible
        if (produit.getQuantiteStock() < request.getQuantite()) {
            throw new RuntimeException("Stock insuffisant ! Stock disponible : " + produit.getQuantiteStock());
        }

        // 4. Vérifier si le produit est déjà dans le panier
        Optional<PanierItem> existingItem = panierRepository
                .findByUtilisateur_IdUtilisateurAndProduit_Id(userId, request.getProduitId());

        if (existingItem.isPresent()) {
            // Si le produit existe déjà, augmenter la quantité (ancien qte + nouvelle qte)
            PanierItem item = existingItem.get();
            int nouvelleQuantite = item.getQuantite() + request.getQuantite();

            // Vérifier le stock pour la nouvelle quantité
            if (produit.getQuantiteStock() < nouvelleQuantite) {
                throw new RuntimeException("Stock insuffisant ! Stock disponible : " + produit.getQuantiteStock());
            }

            item.setQuantite(nouvelleQuantite);
            panierRepository.save(item);
        } else {
            // Sinon, créer un nouvel item
            PanierItem newItem = new PanierItem();
            newItem.setUtilisateur(utilisateur);
            newItem.setProduit(produit);
            newItem.setQuantite(request.getQuantite());
            panierRepository.save(newItem);
        }

        // 5. Retourner le panier complet mis à jour
        return getPanier(userId);
    }

    // ===============================
    // Récupérer le panier de l'utilisateur
    // ===============================
    public PanierResponse getPanier(Long userId) {
        List<PanierItem> items = panierRepository.findByUtilisateur_IdUtilisateur(userId);

        // Convertir en PanierItemResponse avec calculs de prix
        List<PanierItemResponse> itemResponses = items.stream() // transforme la liste en stream pour pouvoir utiliser map
                .map(this::convertToResponse) //map retourne un stream de PanierItemResponse, stream ne stocke pas les donnees comme list qui les stocke
                .collect(Collectors.toList()); //récupère tous les résultats du stream et les remet dans une liste Java classique (List).

        // Calculer le total du panier
        Double totalPanier = calculateTotalPanier(items);

        return new PanierResponse(itemResponses, totalPanier);
    }

    // ===============================
    // Modifier la quantité d'un item
    // ===============================
    @Transactional
    public PanierResponse updateQuantite(Long userId, Long panierItemId, Integer nouvelleQuantite) {
        // 1. Vérifier que l'item existe et appartient à l'utilisateur
        PanierItem item = panierRepository.findById(panierItemId)
                .orElseThrow(() -> new RuntimeException("Item du panier introuvable !"));

        if (!item.getUtilisateur().getIdUtilisateur().equals(userId)) {
            throw new RuntimeException("Vous n'avez pas accès à cet item !");
        }

        // 2. Vérifier le stock disponible
        if (item.getProduit().getQuantiteStock() < nouvelleQuantite) {
            throw new RuntimeException("Stock insuffisant ! Stock disponible : "
                    + item.getProduit().getQuantiteStock());
        }

        // 3. Mettre à jour la quantité
        item.setQuantite(nouvelleQuantite);
        panierRepository.save(item);

        // 4. Retourner le panier mis à jour
        return getPanier(userId);
    }

    // ===============================
    // Retirer un item du panier
    // ===============================
    @Transactional
    public PanierResponse removeFromPanier(Long userId, Long panierItemId) {
        // 1. Vérifier que l'item existe et appartient à l'utilisateur
        PanierItem item = panierRepository.findById(panierItemId)
                .orElseThrow(() -> new RuntimeException("Item du panier introuvable !"));

        if (!item.getUtilisateur().getIdUtilisateur().equals(userId)) {
            throw new RuntimeException("Vous n'avez pas accès à cet item !");
        }

        // 2. Supprimer l'item
        panierRepository.delete(item);

        // 3. Retourner le panier mis à jour
        return getPanier(userId);
    }

    // ===============================
    // Vider complètement le panier, on a une relation en cascade donc on supprime
    // l'utilisateur =>la suppression de tous les panierItems concernant cette
    // utilisateur
    // ===============================
    @Transactional
    public void clearPanier(Long userId) {
        panierRepository.deleteByUtilisateur_IdUtilisateur(userId);
    }

    // ===============================
    // MÉTHODES PRIVÉES DE CALCUL
    // ===============================

    // Calculer le sous-total d'un item (prix × quantité)
    private Double calculateSousTotal(PanierItem item) {
        return item.getProduit().getPrix() * item.getQuantite();
    }

    // Calculer le total du panier
    private Double calculateTotalPanier(List<PanierItem> items) {
        return items.stream()
                .mapToDouble(this::calculateSousTotal) //mapToDouble(item -> calculateSousTotal(item))
                .sum();
    }

    // Convertir PanierItem en PanierItemResponse
    private PanierItemResponse convertToResponse(PanierItem item) {
        Double prixUnitaire = item.getProduit().getPrix();
        Double sousTotal = calculateSousTotal(item);

        return new PanierItemResponse( // contient tous les champs de panierItem a l'exception de l'utilisateur, c'est pour l'affichage dans le web
                item.getId(),
                item.getProduit(),
                item.getQuantite(),
                prixUnitaire,
                sousTotal);
    }
}
