import React, { useState } from 'react';
import { X, UserPlus } from 'lucide-react';
import ModalPortal from './ModalPortal';

const AddUserModal = ({ isOpen, onClose, onSubmit }) => {
    const [formData, setFormData] = useState({
        nom: '',
        prenom: '',
        email: '',
        password: '',
        role: 'CLIENT'
    });
    const [loading, setLoading] = useState(false);

    if (!isOpen) return null;

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        await onSubmit(formData);
        setLoading(false);
    };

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
        zIndex: 99999,
        animation: 'fadeIn 0.2s ease-out'
    };

    const modalContentStyle = {
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        boxShadow: '0 10px 40px rgba(0,0,0,0.15)',
        width: '100%',
        maxWidth: '500px',
        maxHeight: '90vh',
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        animation: 'slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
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
                        <h2 style={{ margin: 0, fontSize: '24px', color: '#1a1f36', fontWeight: '700' }}>Ajouter un utilisateur</h2>
                        <button
                            onClick={onClose}
                            style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer', color: '#697386', display: 'flex', alignItems: 'center' }}
                        >
                            <X size={24} />
                        </button>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div style={{ padding: '32px' }}>
                            <div className="row">
                                <div className="col-md-6 mb-4">
                                    <label className="form-label-premium">Nom</label>
                                    <input
                                        type="text"
                                        name="nom"
                                        value={formData.nom}
                                        onChange={handleChange}
                                        required
                                        className="form-control-premium"
                                        placeholder="Nom"
                                    />
                                </div>
                                <div className="col-md-6 mb-4">
                                    <label className="form-label-premium">Prénom</label>
                                    <input
                                        type="text"
                                        name="prenom"
                                        value={formData.prenom}
                                        onChange={handleChange}
                                        required
                                        className="form-control-premium"
                                        placeholder="Prénom"
                                    />
                                </div>
                            </div>

                            <div className="mb-4">
                                <label className="form-label-premium">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="form-control-premium"
                                    placeholder="email@exemple.com"
                                />
                            </div>

                            <div className="mb-4">
                                <label className="form-label-premium">Mot de passe</label>
                                <input
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                    className="form-control-premium"
                                    placeholder="••••••••"
                                />
                            </div>

                            <div className="mb-2">
                                <label className="form-label-premium">Rôle</label>
                                <select
                                    name="role"
                                    value={formData.role}
                                    onChange={handleChange}
                                    className="form-control-premium"
                                    style={{ appearance: 'none', cursor: 'pointer' }}
                                >
                                    <option value="CLIENT">Client</option>
                                    <option value="ADMIN">Administrateur</option>
                                </select>
                            </div>
                        </div>

                        <div style={{ padding: '24px 32px', backgroundColor: '#f9fafb', borderTop: '1px solid #f0f0f0', display: 'flex', justifyContent: 'flex-end', gap: '12px', borderRadius: '0 0 16px 16px' }}>
                            <button type="button" className="btn btn-secondary" onClick={onClose}>
                                Annuler
                            </button>
                            <button type="submit" className="btn btn-primary" disabled={loading} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                {loading ? 'Création...' : (
                                    <>
                                        <UserPlus size={18} />
                                        Créer l'utilisateur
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

export default AddUserModal;
