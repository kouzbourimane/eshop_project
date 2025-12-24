package com.eshop.eshop.service;

import com.eshop.eshop.model.Commande;
import com.eshop.eshop.model.CommandeItems;
import com.itextpdf.kernel.pdf.PdfDocument;
import com.itextpdf.kernel.pdf.PdfWriter;
import com.itextpdf.layout.Document;
import com.itextpdf.layout.element.Paragraph;
import com.itextpdf.layout.element.Table;
import com.itextpdf.layout.properties.TextAlignment;
import org.springframework.stereotype.Service;

import java.io.FileNotFoundException;
import java.time.format.DateTimeFormatter;

@Service
public class PdfService {

    /**
     * Génère une facture PDF pour une commande
     * 
     * @param commande   La commande pour laquelle générer la facture
     * @param outputPath Le chemin complet du fichier PDF à créer
     * @throws FileNotFoundException Si le dossier de destination n'existe pas
     */
    public void generateInvoice(Commande commande, String outputPath) throws FileNotFoundException {

        // Créer le writer et le document PDF
        PdfWriter writer = new PdfWriter(outputPath);
        PdfDocument pdfDoc = new PdfDocument(writer);
        Document document = new Document(pdfDoc);

        // ============================================================================
        // EN-TÊTE
        // ============================================================================
        Paragraph header = new Paragraph("FACTURE")
                .setFontSize(24)
                .setBold()
                .setTextAlignment(TextAlignment.CENTER);
        document.add(header);

        document.add(new Paragraph("\n"));

        // ============================================================================
        // INFORMATIONS COMMANDE
        // ============================================================================
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("dd/MM/yyyy HH:mm");

        document.add(new Paragraph("Numéro de commande : #" + commande.getId()));
        document.add(new Paragraph("Date : " + commande.getDateCommande().format(formatter)));
        document.add(new Paragraph("Statut : " + commande.getStatut()));

        document.add(new Paragraph("\n"));

        // ============================================================================
        // INFORMATIONS CLIENT
        // ============================================================================
        document.add(new Paragraph("CLIENT").setBold().setFontSize(14));
        document.add(new Paragraph(
                "Nom : " + commande.getUtilisateur().getPrenom() + " " + commande.getUtilisateur().getNom()));
        document.add(new Paragraph("Email : " + commande.getUtilisateur().getEmail()));
        document.add(new Paragraph("Téléphone : " + commande.getTelephone()));
        document.add(new Paragraph("Adresse de livraison : " + commande.getAdresseLivraison()));

        document.add(new Paragraph("\n"));

        // ============================================================================
        // TABLEAU DES PRODUITS
        // ============================================================================
        document.add(new Paragraph("DÉTAILS DE LA COMMANDE").setBold().setFontSize(14));

        // Créer un tableau avec 4 colonnes
        float[] columnWidths = { 4, 1, 2, 2 }; // largeur de chaque colonne, proportionnelle, pas en pixels
        Table table = new Table(columnWidths); // crée le tableau
        table.setWidth(500);  // largeur totale du tableau dans le PDF (500 points environ)

        // ajout des en-têtes du tableau
        table.addHeaderCell("Produit");  
        table.addHeaderCell("Qté");
        table.addHeaderCell("Prix unitaire");
        table.addHeaderCell("Sous-total");

        // Ajouter les items
        for (CommandeItems item : commande.getCommandeItems()) {
            table.addCell(item.getProduit().getNom());
            table.addCell(String.valueOf(item.getQuantite()));
            table.addCell(String.format("%.2f MAD", item.getPrixUnitaire()));
            table.addCell(String.format("%.2f MAD", item.getPrixUnitaire() * item.getQuantite()));
        }

        document.add(table);

        document.add(new Paragraph("\n"));

        // ============================================================================
        // TOTAL
        // ============================================================================
        Paragraph total = new Paragraph("TOTAL : " + String.format("%.2f MAD", commande.getTotal()))
                .setBold()
                .setFontSize(16)
                .setTextAlignment(TextAlignment.RIGHT);
        document.add(total);

        document.add(new Paragraph("\n\n"));

        // ============================================================================
        // PIED DE PAGE
        // ============================================================================
        Paragraph footer = new Paragraph("Merci pour votre commande !")
                .setTextAlignment(TextAlignment.CENTER)
                .setItalic();
        document.add(footer);

        // Fermer le document
        document.close();
    }
}
