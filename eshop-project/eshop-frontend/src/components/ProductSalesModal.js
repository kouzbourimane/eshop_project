import React from 'react';
import ModalPortal from './ModalPortal';

const ProductSalesModal = ({ isOpen, onClose, salesData }) => {
    if (!isOpen || !salesData) return null;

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
        maxWidth: '500px',
        width: '90%',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    };

    return (
        <ModalPortal>
            <div style={overlayStyle}>
                <div style={modalStyle}>
                    <div className="modal-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>
                        <h2>Historique des Ventes</h2>
                        <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer' }}>&times;</button>
                    </div>

                    <div className="stats-content">
                        <h3 style={{ color: '#3498db', marginBottom: '5px' }}>{salesData.produitNom}</h3>

                        <div className="stats-grid" style={{ gridTemplateColumns: '1fr 1fr', marginTop: '20px' }}>
                            <div className="stat-card" style={{ padding: '15px', backgroundColor: '#f8f9fa', boxShadow: 'none', border: '1px solid #eee' }}>
                                <div className="label" style={{ color: '#7f8c8d', fontSize: '14px' }}>Quantité Vendue</div>
                                <div className="value" style={{ fontSize: '24px', color: '#2c3e50', fontWeight: 'bold' }}>
                                    {salesData.quantiteVendue}
                                </div>
                            </div>
                            <div className="stat-card" style={{ padding: '15px', backgroundColor: '#f8f9fa', boxShadow: 'none', border: '1px solid #eee' }}>
                                <div className="label" style={{ color: '#7f8c8d', fontSize: '14px' }}>Revenu Généré</div>
                                <div className="value" style={{ fontSize: '24px', color: '#27ae60', fontWeight: 'bold' }}>
                                    {salesData.revenuGenere.toFixed(2)} €
                                </div>
                            </div>
                        </div>

                        <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#e8f6f3', borderRadius: '4px', color: '#0e6655' }}>
                            <strong>Note:</strong> Ces statistiques sont basées sur les commandes confirmées et livrées uniquement.
                        </div>
                    </div>

                    <div className="modal-actions" style={{ marginTop: '20px' }}>
                        <button className="btn btn-secondary" onClick={onClose} style={{ width: '100%' }}>
                            Fermer
                        </button>
                    </div>
                </div>
            </div>
        </ModalPortal>
    );
};

export default ProductSalesModal;
