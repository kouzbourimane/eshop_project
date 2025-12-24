import React, { useState } from 'react';
import ModalPortal from './ModalPortal';

const StockAdjustmentModal = ({ isOpen, onClose, onSubmit, product }) => {
    const [quantite, setQuantite] = useState(0);
    const [error, setError] = useState('');

    if (!isOpen || !product) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isNaN(quantite) || quantite < 0) {
            setError('Veuillez entrer une quantité valide (nombre positif).');
            return;
        }
        onSubmit(product.id, parseInt(quantite));
        setQuantite(0);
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
        maxWidth: '400px',
        width: '90%',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    };

    return (
        <ModalPortal>
            <div style={overlayStyle}>
                <div style={modalStyle}>
                    <div className="modal-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                        <h2>Ajuster le Stock</h2>
                        <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer' }}>&times;</button>
                    </div>

                    <p style={{ marginBottom: '20px' }}>
                        Produit: <strong>{product.titre || product.nom}</strong><br />
                        Stock actuel: <strong>{product.quantiteStock}</strong>
                    </p>

                    {error && <div className="error">{error}</div>}

                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Nouvelle Quantité de Stock</label>
                            <input
                                type="number"
                                min="0"
                                value={quantite}
                                onChange={(e) => setQuantite(e.target.value)}
                                placeholder="Entrez la nouvelle quantité"
                                autoFocus
                                style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                            />
                        </div>

                        <div className="modal-actions" style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '20px' }}>
                            <button type="button" className="btn btn-secondary" onClick={onClose}>
                                Annuler
                            </button>
                            <button type="submit" className="btn btn-primary">
                                Mettre à jour
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </ModalPortal>
    );
};

export default StockAdjustmentModal;
