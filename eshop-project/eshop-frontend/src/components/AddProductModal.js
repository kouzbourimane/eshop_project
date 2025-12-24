import React, { useState, useEffect } from 'react';
import { X, Save, Image as ImageIcon } from 'lucide-react';
import adminService from '../services/adminService';
import ModalPortal from './ModalPortal';

const AddProductModal = ({ isOpen, onClose, onProductAdded }) => {
    const [formData, setFormData] = useState({
        nom: '',
        description: '',
        prix: '',
        quantiteStock: '',
        imageUrl: '',
        categorieId: ''
    });

    const [selectedFile, setSelectedFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);

    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Charger les catégories à l'ouverture du modal
    useEffect(() => {
        if (isOpen) {
            loadCategories();
            // Reset form
            setFormData({
                nom: '',
                description: '',
                prix: '',
                quantiteStock: '',
                imageUrl: '',
                categorieId: ''
            });
            setError(null);
        }
    }, [isOpen]);

    const loadCategories = async () => {
        try {
            const data = await adminService.getAllCategories();
            setCategories(data);
            if (data.length > 0) {
                setFormData(prev => ({ ...prev, categorieId: data[0].idCategorie }));
            }
        } catch (err) {
            console.error("Erreur chargement catégories", err);
            setError("Impossible de charger les catégories");
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedFile(file);
            // Create preview URL
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviewUrl(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            // Validation simple
            if (!formData.nom || !formData.prix || !formData.quantiteStock) {
                throw new Error("Veuillez remplir les champs obligatoires (*)");
            }

            const selectedCategory = categories.find(c => c.idCategorie.toString() === formData.categorieId.toString());

            const productToSend = {
                nom: formData.nom,
                description: formData.description,
                prix: parseFloat(formData.prix),
                quantiteStock: parseInt(formData.quantiteStock),
                categorie: selectedCategory,
                actif: true
            };

            const formDataToSend = new FormData();

            // Ajouter le produit en tant que JSON Blob
            const produitBlob = new Blob([JSON.stringify(productToSend)], {
                type: 'application/json'
            });
            formDataToSend.append('produit', produitBlob);

            // Ajouter l'image si elle existe
            if (selectedFile) {
                formDataToSend.append('image', selectedFile);
            }

            await adminService.createProduit(formDataToSend);
            onProductAdded();
            onClose();
        } catch (err) {
            setError(err.response?.data?.message || err.message || "Erreur lors de la création du produit");
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    // Styles
    const modalOverlayStyle = {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.5)',
        backdropFilter: 'blur(2px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 99999, // Force highest priority
        animation: 'fadeIn 0.2s ease-out'
    };

    const modalContentStyle = {
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        boxShadow: '0 10px 40px rgba(0,0,0,0.15)',
        width: '100%',
        maxWidth: '650px',
        maxHeight: '90vh',
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        animation: 'slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
    };

    const headerStyle = {
        padding: '24px 32px',
        borderBottom: '1px solid #f0f0f0',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#fff'
    };

    const titleStyle = {
        fontSize: '24px',
        fontWeight: '700',
        color: '#1a1f36',
        margin: 0
    };

    const closeBtnStyle = {
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        color: '#697386',
        padding: '8px',
        borderRadius: '50%',
        transition: 'all 0.2s',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
    };

    const bodyStyle = {
        padding: '32px'
    };

    const formGroupStyle = {
        marginBottom: '24px'
    };

    const labelStyle = {
        display: 'block',
        marginBottom: '8px',
        fontSize: '14px',
        fontWeight: '600',
        color: '#3c4257',
        letterSpacing: '0.02em'
    };

    const inputStyle = {
        width: '100%',
        padding: '12px 16px',
        fontSize: '15px',
        color: '#1a1f36',
        backgroundColor: '#fff',
        border: '1px solid #e3e8ee',
        borderRadius: '8px',
        transition: 'all 0.2s ease',
        outline: 'none',
        boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
    };

    const footerStyle = {
        padding: '24px 32px',
        backgroundColor: '#f9fafb',
        borderTop: '1px solid #f0f0f0',
        display: 'flex',
        justifyContent: 'flex-end',
        gap: '12px',
        borderRadius: '0 0 16px 16px'
    };

    const primaryBtnStyle = {
        backgroundColor: '#635bff',
        color: 'white',
        border: 'none',
        padding: '12px 24px',
        fontSize: '15px',
        fontWeight: '600',
        borderRadius: '8px',
        cursor: 'pointer',
        boxShadow: '0 4px 6px rgba(50, 50, 93, 0.11), 0 1px 3px rgba(0, 0, 0, 0.08)',
        transition: 'all 0.2s',
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
    };

    const secondaryBtnStyle = {
        backgroundColor: 'white',
        color: '#3c4257',
        border: '1px solid #e3e8ee',
        padding: '12px 24px',
        fontSize: '15px',
        fontWeight: '600',
        borderRadius: '8px',
        cursor: 'pointer',
        transition: 'all 0.2s'
    };

    const focusInput = (e) => {
        e.target.style.borderColor = '#635bff';
        e.target.style.boxShadow = '0 0 0 4px rgba(99, 91, 255, 0.15)';
    };

    const blurInput = (e) => {
        e.target.style.borderColor = '#e3e8ee';
        e.target.style.boxShadow = '0 1px 2px rgba(0,0,0,0.05)';
    };

    return (
        <ModalPortal>
            <div style={modalOverlayStyle}>
                <style>
                    {`
                        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
                        @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
                    `}
                </style>
                <div style={modalContentStyle}>
                    <div style={{ padding: '24px 32px', borderBottom: '1px solid #f0f0f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h2 style={{ margin: 0, fontSize: '24px', color: '#1a1f36' }}>Ajouter un produit</h2>
                        <button
                            onClick={onClose}
                            style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer', color: '#697386' }}
                        >
                            <X size={24} />
                        </button>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div style={{ padding: '32px' }}>
                            {error && (
                                <div className="error" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <X size={20} /> {error}
                                </div>
                            )}

                            <div className="form-group">
                                <label className="form-label-premium">Nom du produit <span style={{ color: '#e53e3e' }}>*</span></label>
                                <input
                                    type="text"
                                    name="nom"
                                    value={formData.nom}
                                    onChange={handleChange}
                                    placeholder="Ex: Ray-Ban Aviator"
                                    required
                                    className="form-control-premium"
                                />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>
                                <div>
                                    <label className="form-label-premium">Prix (€) <span style={{ color: '#e53e3e' }}>*</span></label>
                                    <input
                                        type="number"
                                        name="prix"
                                        value={formData.prix}
                                        onChange={handleChange}
                                        step="0.01"
                                        min="0"
                                        required
                                        className="form-control-premium"
                                    />
                                </div>
                                <div>
                                    <label className="form-label-premium">Stock initial <span style={{ color: '#e53e3e' }}>*</span></label>
                                    <input
                                        type="number"
                                        name="quantiteStock"
                                        value={formData.quantiteStock}
                                        onChange={handleChange}
                                        min="0"
                                        required
                                        className="form-control-premium"
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label className="form-label-premium">Catégorie</label>
                                <select
                                    name="categorieId"
                                    value={formData.categorieId}
                                    onChange={handleChange}
                                    className="form-control-premium"
                                    style={{ appearance: 'none', cursor: 'pointer' }}
                                >
                                    <option value="">Sélectionner une catégorie</option>
                                    {categories.map(cat => (
                                        <option key={cat.idCategorie} value={cat.idCategorie}>
                                            {cat.nom}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="form-group">
                                <label className="form-label-premium">Description</label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    rows="3"
                                    placeholder="Description détaillée du produit..."
                                    className="form-control-premium"
                                    style={{ resize: 'vertical', minHeight: '100px' }}
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label-premium">Image du produit</label>
                                <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                                    <div style={{ flex: 1 }}>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleFileChange}
                                            className="form-control-premium"
                                            style={{ paddingTop: '10px' }}
                                        />
                                        <p style={{ marginTop: '8px', fontSize: '13px', color: '#697386' }}>
                                            Choisissez une image depuis votre ordinateur
                                        </p>
                                    </div>
                                    {previewUrl && (
                                        <div style={{
                                            width: '80px',
                                            height: '80px',
                                            border: '1px solid #e3e8ee',
                                            borderRadius: '8px',
                                            overflow: 'hidden',
                                            backgroundColor: '#f7f9fc',
                                            flexShrink: 0
                                        }}>
                                            <img src={previewUrl} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div style={{ padding: '24px 32px', backgroundColor: '#f9fafb', borderTop: '1px solid #f0f0f0', display: 'flex', justifyContent: 'flex-end', gap: '12px', borderRadius: '0 0 16px 16px' }}>
                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={onClose}
                                disabled={loading}
                            >
                                Annuler
                            </button>
                            <button
                                type="submit"
                                className="btn btn-primary"
                                disabled={loading}
                                style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                            >
                                {loading ? 'Création...' : (
                                    <>
                                        <Save size={18} />
                                        Créer le produit
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </ModalPortal>
    );
};

export default AddProductModal;
