package com.eshop.eshop.service;

import com.eshop.eshop.dto.CommandeResponse;
import com.eshop.eshop.dto.CreateCommandeRequest;
import com.eshop.eshop.model.*;
import com.eshop.eshop.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.io.File;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class CommandeService {

    private final CommandeRepository commandeRepository;
    private final CommandeItemsRepository commandeItemsRepository;
    private final PanierRepository panierRepository;
    private final UtilisateurRepository utilisateurRepository;
    private final PdfService pdfService;
    private final PaymentRepository paymentRepository;
    private final StockService stockService;

    public CommandeService(CommandeRepository commandeRepository,
            CommandeItemsRepository commandeItemsRepository,
            PanierRepository panierRepository,
            UtilisateurRepository utilisateurRepository,
            PdfService pdfService,
            PaymentRepository paymentRepository,
            StockService stockService) {
        this.commandeRepository = commandeRepository;
        this.commandeItemsRepository = commandeItemsRepository;
        this.panierRepository = panierRepository;
        this.utilisateurRepository = utilisateurRepository;
        this.pdfService = pdfService;
        this.paymentRepository = paymentRepository;
        this.stockService = stockService;
    }

    /**
     * Valide la commande : convertit le panier en commande, génère le PDF, et vide
     * le panier
     */
    @Transactional
    public CommandeResponse validerCommande(Long userId, CreateCommandeRequest request) {

        // ============================================================================
        // ÉTAPE 1 : Récupérer l'utilisateur
        // ============================================================================
        Utilisateur utilisateur = utilisateurRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Utilisateur introuvable !"));

        // ============================================================================
        // ÉTAPE 2 : Récupérer le panier
        // ============================================================================
        List<PanierItem> panierItems = panierRepository.findByUtilisateur_IdUtilisateur(userId);

        if (panierItems.isEmpty()) {
            throw new RuntimeException("Le panier est vide ! Impossible de créer une commande.");
        }

        // ============================================================================
        // ÉTAPE 3 : Calculer le total de la commande
        // ============================================================================
        Double total = panierItems.stream()
                .mapToDouble(item -> item.getProduit().getPrix() * item.getQuantite())
                .sum();

        // ============================================================================
        // ÉTAPE 4 : Créer la commande
        // ============================================================================
        Commande commande = new Commande();
        commande.setUtilisateur(utilisateur);
        commande.setDateCommande(LocalDateTime.now());
        commande.setStatut(com.eshop.eshop.model.enumeration.StatutCommande.EN_ATTENTE);
        commande.setTotal(total);
        commande.setAdresseLivraison(request.getAdresseLivraison());
        commande.setTelephone(request.getTelephone());

        // Sauvegarder la commande d'abord pour obtenir l'ID
        commande = commandeRepository.save(commande);

        // ============================================================================
        // ÉTAPE 4.5 : Créer le paiement associé à la commande
        // ============================================================================
        if (request.getMethodePaiement() != null && !request.getMethodePaiement().isEmpty()) {
            Payment payment = new Payment();
            payment.setCommande(commande);
            payment.setMontant(total);
            payment.setDatePaiement(LocalDateTime.now());

            // Convertir la méthode de paiement String en enum
            try {
                payment.setMethodePaiement(
                        com.eshop.eshop.model.enumeration.MethodePaiement
                                .valueOf(request.getMethodePaiement().toUpperCase()));
            } catch (IllegalArgumentException e) {
                throw new RuntimeException("Méthode de paiement invalide : " + request.getMethodePaiement());
            }

            // Définir le statut du paiement selon la méthode
            if ("LIVRAISON".equalsIgnoreCase(request.getMethodePaiement())) {
                payment.setStatut(com.eshop.eshop.model.enumeration.StatutPaiement.EN_ATTENTE);
            } else {
                payment.setStatut(com.eshop.eshop.model.enumeration.StatutPaiement.VALIDE);
            }

            // Générer une référence de transaction unique
            payment.setReferenceTransaction("TXN-" + commande.getId() + "-" + System.currentTimeMillis());

            // Sauvegarder le paiement
            paymentRepository.save(payment);

            // Associer le paiement à la commande
            commande.setPayment(payment);
        }

        // ============================================================================
        // ÉTAPE 5 : Convertir les items du panier en items de commande, c-a-d creation
        // de CommandeItems
        // ============================================================================
        List<CommandeItems> commandeItemsList = new ArrayList<>();

        for (PanierItem panierItem : panierItems) {
            // Vérifier le stock avant tout
            if (!stockService.verifierStockDisponible(panierItem.getProduit().getId(), panierItem.getQuantite())) {
                throw new RuntimeException("Stock insuffisant pour le produit : " + panierItem.getProduit().getNom());
            }

            // NOTE: On ne diminue PAS le stock ici. On attend la confirmation de l'admin.
            // stockService.diminuerStock(panierItem.getProduit().getId(),
            // panierItem.getQuantite());

            CommandeItems commandeItem = new CommandeItems();
            commandeItem.setCommande(commande);
            commandeItem.setProduit(panierItem.getProduit());
            commandeItem.setQuantite(panierItem.getQuantite());
            commandeItem.setPrixUnitaire(panierItem.getProduit().getPrix());
            // Calculer et définir le sous-total
            commandeItem.setSousTotal(panierItem.getProduit().getPrix() * panierItem.getQuantite());

            commandeItemsList.add(commandeItem);
        }

        // Sauvegarder les items de commande
        commandeItemsRepository.saveAll(commandeItemsList);

        // Mettre à jour la commande avec les items
        commande.setCommandeItems(commandeItemsList);

        // ============================================================================
        // ÉTAPE 6 : Générer la facture PDF
        // ============================================================================
        String pdfFileName = "commande_" + commande.getId() + ".pdf";
        String pdfPath = "src/main/resources/static/invoices/" + pdfFileName;

        // Créer le dossier s'il n'existe pas
        File directory = new File("src/main/resources/static/invoices");
        if (!directory.exists()) {
            directory.mkdirs();
        }

        try {
            pdfService.generateInvoice(commande, pdfPath);
        } catch (Exception e) {
            throw new RuntimeException("Erreur lors de la génération du PDF : " + e.getMessage());
        }

        // ============================================================================
        // ÉTAPE 7 : Vider le panier
        // ============================================================================
        panierRepository.deleteAll(panierItems);

        // ============================================================================
        // ÉTAPE 8 : Créer la réponse
        // ============================================================================
        CommandeResponse response = new CommandeResponse();
        response.setCommandeId(commande.getId());
        response.setDateCommande(commande.getDateCommande());
        response.setStatut(commande.getStatut().toString());
        response.setTotal(commande.getTotal());
        response.setPdfUrl("/invoices/" + pdfFileName);

        // Convertir les items pour la réponse
        List<CommandeResponse.CommandeItemDto> itemDtos = commandeItemsList.stream()
                .map(item -> new CommandeResponse.CommandeItemDto(
                        item.getProduit().getNom(),
                        item.getQuantite(),
                        item.getPrixUnitaire(),
                        item.getPrixUnitaire() * item.getQuantite()))
                .collect(Collectors.toList());

        response.setItems(itemDtos);

        return response;
    }

    /**
     * Récupérer l'historique des commandes d'un utilisateur
     */
    public List<Commande> getCommandesByUser(Long userId) {
        return commandeRepository.findByUtilisateur_IdUtilisateur(userId);
    }

    /**
     * Récupérer une commande par son ID
     */
    public Commande getCommandeById(Long commandeId) {
        return commandeRepository.findById(commandeId)
                .orElseThrow(() -> new RuntimeException("Commande introuvable !"));
    }

    // ============================================================================
    // ADMIN METHODS
    // ============================================================================

    /**
     * Récupérer toutes les commandes (tous utilisateurs) - ADMIN uniquement
     * Triées par date (plus récentes en premier)
     */
    public List<Commande> getAllCommandes() {
        return commandeRepository.findAll().stream()
                .sorted((c1, c2) -> c2.getDateCommande().compareTo(c1.getDateCommande()))
                .collect(Collectors.toList());
    }

    /**
     * Confirmer une commande - ADMIN uniquement
     * Diminue le stock des produits et change le statut à CONFIRMEE
     */
    @Transactional
    public Commande confirmerCommande(Long commandeId) {
        Commande commande = getCommandeById(commandeId);

        // Vérifier que la commande est en attente
        if (commande.getStatut() != com.eshop.eshop.model.enumeration.StatutCommande.EN_ATTENTE) {
            throw new RuntimeException("Seules les commandes en attente peuvent être confirmées. " +
                    "Statut actuel : " + commande.getStatut());
        }

        // DÉDUIRE LE STOCK MAINTENANT
        for (CommandeItems item : commande.getCommandeItems()) {
            // Vérifier une dernière fois si le stock est toujours là
            if (!stockService.verifierStockDisponible(item.getProduit().getId(), item.getQuantite())) {
                throw new RuntimeException(
                        "Impossible de confirmer : Stock insuffisant pour " + item.getProduit().getNom());
            }
            // Diminuer le stock
            stockService.diminuerStock(item.getProduit().getId(), item.getQuantite());
        }

        // Mettre à jour le statut de la commande
        commande.setStatut(com.eshop.eshop.model.enumeration.StatutCommande.CONFIRMEE);

        // Mettre à jour le statut du paiement si nécessaire
        if (commande.getPayment() != null) {
            commande.getPayment().setStatut(com.eshop.eshop.model.enumeration.StatutPaiement.VALIDE);
            paymentRepository.save(commande.getPayment());
        }

        return commandeRepository.save(commande);
    }

    /**
     * Annuler une commande - ADMIN uniquement
     * Restaure le stock des produits et change le statut à ANNULEE
     */
    @Transactional
    public Commande annulerCommande(Long commandeId) {
        Commande commande = getCommandeById(commandeId);

        // Vérifier que la commande n'est pas déjà annulée
        if (commande.getStatut() == com.eshop.eshop.model.enumeration.StatutCommande.ANNULEE) {
            throw new RuntimeException("Cette commande est déjà annulée !");
        }

        // Restaurer le stock (Seulement si la commande était CONFIRMEE ou LIVREE)
        // Si elle était EN_ATTENTE, le stock n'avait pas encore été touché
        if (commande.getStatut() == com.eshop.eshop.model.enumeration.StatutCommande.CONFIRMEE ||
                commande.getStatut() == com.eshop.eshop.model.enumeration.StatutCommande.LIVREE) {
            for (CommandeItems item : commande.getCommandeItems()) {
                stockService.augmenterStock(item.getProduit().getId(), item.getQuantite());
            }
        }

        // Mettre à jour le statut de la commande
        commande.setStatut(com.eshop.eshop.model.enumeration.StatutCommande.ANNULEE);

        // Mettre à jour le statut du paiement
        if (commande.getPayment() != null) {
            commande.getPayment().setStatut(com.eshop.eshop.model.enumeration.StatutPaiement.REMBOURSE);
            paymentRepository.save(commande.getPayment());
        }

        return commandeRepository.save(commande);
    }

    /**
     * Marquer une commande comme LIVREE - ADMIN uniquement
     */
    @Transactional
    public Commande livrerCommande(Long commandeId) {
        Commande commande = getCommandeById(commandeId);

        // Vérifier que la commande est confirmée
        if (commande.getStatut() != com.eshop.eshop.model.enumeration.StatutCommande.CONFIRMEE) {
            throw new RuntimeException("Seules les commandes confirmées peuvent être marquées comme livrées. " +
                    "Statut actuel : " + commande.getStatut());
        }

        // Mettre à jour le statut de la commande
        commande.setStatut(com.eshop.eshop.model.enumeration.StatutCommande.LIVREE);

        // Mettre à jour le statut du paiement (Spécialement pour paiement à la
        // livraison)
        if (commande.getPayment() != null) {
            commande.getPayment().setStatut(com.eshop.eshop.model.enumeration.StatutPaiement.VALIDE);
            paymentRepository.save(commande.getPayment());
        }

        return commandeRepository.save(commande);
    }

    /**
     * Récupérer les détails complets d'une commande - ADMIN uniquement
     */
    public com.eshop.eshop.dto.CommandeDetailsResponse getCommandeDetails(Long commandeId) {
        Commande commande = getCommandeById(commandeId);

        com.eshop.eshop.dto.CommandeDetailsResponse response = new com.eshop.eshop.dto.CommandeDetailsResponse();
        response.setCommandeId(commande.getId());
        response.setDateCommande(commande.getDateCommande());
        response.setStatut(commande.getStatut().toString());
        response.setTotal(commande.getTotal());
        response.setAdresseLivraison(commande.getAdresseLivraison());
        response.setTelephone(commande.getTelephone());

        // Customer information
        Utilisateur user = commande.getUtilisateur();
        com.eshop.eshop.dto.CommandeDetailsResponse.CustomerInfo customerInfo = new com.eshop.eshop.dto.CommandeDetailsResponse.CustomerInfo(
                user.getIdUtilisateur(),
                user.getNom(),
                user.getPrenom(),
                user.getEmail());
        response.setCustomer(customerInfo);

        // Order items
        List<com.eshop.eshop.dto.CommandeDetailsResponse.OrderItemInfo> items = commande.getCommandeItems().stream()
                .map(item -> new com.eshop.eshop.dto.CommandeDetailsResponse.OrderItemInfo(
                        item.getProduit().getId(),
                        item.getProduit().getNom(),
                        item.getQuantite(),
                        item.getPrixUnitaire(),
                        item.getSousTotal()))
                .collect(Collectors.toList());
        response.setItems(items);

        // Payment information
        if (commande.getPayment() != null) {
            Payment payment = commande.getPayment();
            com.eshop.eshop.dto.CommandeDetailsResponse.PaymentInfo paymentInfo = new com.eshop.eshop.dto.CommandeDetailsResponse.PaymentInfo(
                    payment.getId(),
                    payment.getMethodePaiement().toString(),
                    payment.getStatut().toString(),
                    payment.getDatePaiement(),
                    payment.getReferenceTransaction());
            response.setPayment(paymentInfo);
        }

        return response;
    }

    /**
     * Récupérer les statistiques des commandes - ADMIN uniquement
     */
    public com.eshop.eshop.dto.StatistiquesCommandesResponse getStatistiquesCommandes() {
        List<Commande> allCommandes = commandeRepository.findAll();

        long total = allCommandes.size();
        long enAttente = allCommandes.stream()
                .filter(c -> c.getStatut() == com.eshop.eshop.model.enumeration.StatutCommande.EN_ATTENTE)
                .count();
        long confirmees = allCommandes.stream()
                .filter(c -> c.getStatut() == com.eshop.eshop.model.enumeration.StatutCommande.CONFIRMEE)
                .count();
        long annulees = allCommandes.stream()
                .filter(c -> c.getStatut() == com.eshop.eshop.model.enumeration.StatutCommande.ANNULEE)
                .count();
        long livrees = allCommandes.stream()
                .filter(c -> c.getStatut() == com.eshop.eshop.model.enumeration.StatutCommande.LIVREE)
                .count();

        // Calculer le revenu total (commandes confirmées et livrées uniquement)
        double revenuTotal = allCommandes.stream()
                .filter(c -> c.getStatut() == com.eshop.eshop.model.enumeration.StatutCommande.CONFIRMEE ||
                        c.getStatut() == com.eshop.eshop.model.enumeration.StatutCommande.LIVREE)
                .mapToDouble(Commande::getTotal)
                .sum();

        // Revenu du jour
        LocalDateTime debutJour = LocalDateTime.now().toLocalDate().atStartOfDay();
        double revenuJour = allCommandes.stream()
                .filter(c -> (c.getStatut() == com.eshop.eshop.model.enumeration.StatutCommande.CONFIRMEE ||
                        c.getStatut() == com.eshop.eshop.model.enumeration.StatutCommande.LIVREE) &&
                        c.getDateCommande().isAfter(debutJour))
                .mapToDouble(Commande::getTotal)
                .sum();

        // Revenu de la semaine
        LocalDateTime debutSemaine = LocalDateTime.now().minusDays(7);
        double revenuSemaine = allCommandes.stream()
                .filter(c -> (c.getStatut() == com.eshop.eshop.model.enumeration.StatutCommande.CONFIRMEE ||
                        c.getStatut() == com.eshop.eshop.model.enumeration.StatutCommande.LIVREE) &&
                        c.getDateCommande().isAfter(debutSemaine))
                .mapToDouble(Commande::getTotal)
                .sum();

        // Revenu du mois
        LocalDateTime debutMois = LocalDateTime.now().minusDays(30);
        double revenuMois = allCommandes.stream()
                .filter(c -> (c.getStatut() == com.eshop.eshop.model.enumeration.StatutCommande.CONFIRMEE ||
                        c.getStatut() == com.eshop.eshop.model.enumeration.StatutCommande.LIVREE) &&
                        c.getDateCommande().isAfter(debutMois))
                .mapToDouble(Commande::getTotal)
                .sum();

        return new com.eshop.eshop.dto.StatistiquesCommandesResponse(
                total, enAttente, confirmees, annulees, livrees,
                revenuTotal, revenuJour, revenuSemaine, revenuMois);
    }
}
