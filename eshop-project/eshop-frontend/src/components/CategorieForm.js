import React, { useState, useEffect } from 'react';
import './ConfirmDialog.css'; // Reuse styles from ConfirmDialog
import ModalPortal from './ModalPortal';

const CategorieForm = ({ isOpen, onClose, onSubmit, initialData = null }) => {
    const [nom, setNom] = useState('');
    const [description, setDescription] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        if (initialData) {
            setNom(initialData.nom);
            setDescription(initialData.description || '');
        } else {
            setNom('');
            setDescription('');
        }
        setError('');
    }, [initialData, isOpen]);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!nom.trim()) {
            setError('Le nom de la catégorie est requis');
            return;
        }

        onSubmit({ nom, description });
    };

    if (!isOpen) return null;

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
        maxHeight: '90vh',
        overflowY: 'auto',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    };

    return (
        <ModalPortal>
            <div style={overlayStyle}>
                <div style={modalStyle}>
                    <div className="modal-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                        <h2>{initialData ? 'Modifier la catégorie' : 'Nouvelle catégorie'}</h2>
                        <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer' }}>&times;</button>
                    </div>

                    {error && <div className="error">{error}</div>}

                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Nom <span style={{ color: 'red' }}>*</span></label>
                            <input
                                type="text"
                                value={nom}
                                onChange={(e) => setNom(e.target.value)}
                                placeholder="Ex: Électronique"
                            />
                        </div>

                        <div className="form-group">
                            <label>Description</label>
                            <textarea
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="Description de la catégorie..."
                                rows="4"
                            />
                        </div>

                        <div className="modal-actions">
                            <button type="button" className="btn btn-secondary" onClick={onClose}>
                                Annuler
                            </button>
                            <button type="submit" className="btn btn-primary">
                                {initialData ? 'Mettre à jour' : 'Créer'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </ModalPortal>
    );
};

export default CategorieForm;
