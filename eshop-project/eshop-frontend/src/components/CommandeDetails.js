import React from 'react';
import './ConfirmDialog.css'; // Reuse styles
import ModalPortal from './ModalPortal';

const CommandeDetails = ({ isOpen, onClose, commande, onConfirm, onCancel }) => {
    if (!isOpen || !commande) return null;

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleString('fr-FR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case 'EN_ATTENTE': return 'badge-warning';
            case 'CONFIRMEE': return 'badge-success';
            case 'LIVREE': return 'badge-info';
            case 'ANNULEE': return 'badge-danger';
            default: return 'badge-secondary';
        }
    };

    const overlayStyle = {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 99999, // Force highest priority
        backdropFilter: 'blur(2px)'
    };

    const modalStyle = {
        backgroundColor: 'white',
        padding: '30px',
        borderRadius: '8px',
        maxWidth: '800px',
        width: '90%',
        maxHeight: '90vh',
        overflowY: 'auto',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    };

    return (
        <ModalPortal>
            <div style={overlayStyle}>
                <div style={modalStyle}>
                    <div className="modal-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>
                        <h2>Commande #{commande.commandeId}</h2>
                        <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer' }}>&times;</button>
                    </div>

                    <div className="order-details-content">
                        {/* Customer Info */}
                        <div className="details-section" style={{ marginBottom: '20px', color: '#1F2937' }}>
                            <h3 style={{ fontSize: '16px', color: '#1e3a8a', borderBottom: '1px solid #eee', paddingBottom: '5px' }}>Information Client</h3>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                                <div>
                                    <strong>Nom:</strong> {commande.customer?.nom} {commande.customer?.prenom}
                                </div>
                                <div>
                                    <strong>Email:</strong> {commande.customer?.email}
                                </div>
                                <div>
                                    <strong>Téléphone:</strong> {commande.telephone}
                                </div>
                                <div>
                                    <strong>Adresse:</strong> {commande.adresseLivraison}
                                </div>
                            </div>
                        </div>

                        {/* Order Items */}
                        <div className="details-section" style={{ marginBottom: '20px', color: '#1F2937' }}>
                            <h3 style={{ fontSize: '16px', color: '#1e3a8a', borderBottom: '1px solid #eee', paddingBottom: '5px' }}>Articles</h3>
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <thead style={{ backgroundColor: '#f8f9fa' }}>
                                    <tr>
                                        <th style={{ padding: '8px', textAlign: 'left' }}>Produit</th>
                                        <th style={{ padding: '8px', textAlign: 'center' }}>Quantité</th>
                                        <th style={{ padding: '8px', textAlign: 'right' }}>Prix Unitaire</th>
                                        <th style={{ padding: '8px', textAlign: 'right' }}>Total</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {commande.items?.map((item, index) => (
                                        <tr key={index} style={{ borderBottom: '1px solid #eee' }}>
                                            <td style={{ padding: '8px' }}>{item.nomProduit}</td>
                                            <td style={{ padding: '8px', textAlign: 'center' }}>{item.quantite}</td>
                                            <td style={{ padding: '8px', textAlign: 'right' }}>{(item.prixUnitaire || 0).toFixed(2)} €</td>
                                            <td style={{ padding: '8px', textAlign: 'right' }}>{(item.sousTotal || 0).toFixed(2)} €</td>
                                        </tr>
                                    ))}
                                </tbody>
                                <tfoot>
                                    <tr>
                                        <td colSpan="3" style={{ padding: '8px', textAlign: 'right', fontWeight: 'bold' }}>Total Commande:</td>
                                        <td style={{ padding: '8px', textAlign: 'right', fontWeight: 'bold', color: '#27ae60', fontSize: '1.1em' }}>
                                            {(commande.total || 0).toFixed(2)} €
                                        </td>
                                    </tr>
                                </tfoot>
                            </table>
                        </div>

                        {/* Payment Info */}
                        <div className="details-section" style={{ marginBottom: '20px', color: '#1F2937' }}>
                            <h3 style={{ fontSize: '16px', color: '#1e3a8a', borderBottom: '1px solid #eee', paddingBottom: '5px' }}>Paiement</h3>
                            <div>
                                Status: <span className={`badge ${commande.payment?.statutPaiement === 'VALIDE' ? 'badge-success' : 'badge-warning'}`}>
                                    {commande.payment?.statutPaiement || 'NON DÉFINI'}
                                </span>
                                <span style={{ marginLeft: '15px' }}>Méthode de paiement: {commande.payment?.methodePaiement || '-'}</span>
                                <span style={{ marginLeft: '15px' }}>Date: {commande.payment?.datePaiement ? formatDate(commande.payment?.datePaiement) : '-'}</span>
                            </div>
                        </div>
                    </div>

                    <div className="modal-actions" style={{ marginTop: '20px', borderTop: '1px solid #eee', paddingTop: '15px' }}>
                        {commande.statut === 'EN_ATTENTE' && (
                            <>
                                <button className="btn btn-success" onClick={() => onConfirm(commande.commandeId)}>
                                    Confirmer la commande
                                </button>
                                <button className="btn btn-danger" onClick={() => onCancel(commande.commandeId)}>
                                    Annuler la commande
                                </button>
                            </>
                        )}
                        {commande.statut === 'CONFIRMEE' && (
                            <button className="btn btn-danger" onClick={() => onCancel(commande.commandeId)}>
                                Annuler et Rembourser
                            </button>
                        )}
                        <button className="btn btn-secondary" onClick={onClose}>
                            Fermer
                        </button>
                    </div>
                </div>
            </div>
        </ModalPortal>
    );
};

export default CommandeDetails;
