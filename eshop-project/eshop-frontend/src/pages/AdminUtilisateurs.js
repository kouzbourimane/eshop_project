import React, { useState, useEffect } from 'react';
import { Trash2, UserPlus } from 'lucide-react';
import adminService from '../services/adminService';
import UserOrdersModal from '../components/UserOrdersModal';
import ConfirmDialog from '../components/ConfirmDialog';
import AddUserModal from '../components/AddUserModal';

const AdminUtilisateurs = () => {
    const [utilisateurs, setUtilisateurs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [message, setMessage] = useState(null);

    // Modal states
    const [ordersModalOpen, setOrdersModalOpen] = useState(false);
    const [userOrders, setUserOrders] = useState([]);
    const [selectedUser, setSelectedUser] = useState(null);
    const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
    const [addUserModalOpen, setAddUserModalOpen] = useState(false);

    useEffect(() => {
        loadUtilisateurs();
    }, []);

    const loadUtilisateurs = async () => {
        try {
            setLoading(true);
            const data = await adminService.getAllUtilisateurs();
            setUtilisateurs(data);
            setLoading(false);
        } catch (err) {
            setError("Impossible de charger les utilisateurs.");
            setLoading(false);
        }
    };

    const handleAddUser = async (userData) => {
        try {
            await adminService.createUtilisateur(userData);
            setMessage("Utilisateur créé avec succès");
            setAddUserModalOpen(false);
            loadUtilisateurs();
            setTimeout(() => setMessage(null), 3000);
        } catch (err) {
            setError(err.response?.data?.message || "Erreur lors de la création");
        }
    };

    const handleDeleteClick = (user) => {
        if (user.role === 'ADMIN') {
            // Optional: prevent deleting admins via UI for safety
            // but controller handles it too or we can allow it
        }
        setSelectedUser(user);
        setDeleteConfirmOpen(true);
    };

    const executeDelete = async () => {
        try {
            await adminService.deleteUtilisateur(selectedUser.id);
            setMessage(`Utilisateur "${selectedUser.email}" supprimé avec succès`);
            setDeleteConfirmOpen(false);
            loadUtilisateurs();
            setTimeout(() => setMessage(null), 3000);
        } catch (err) {
            setError(err.response?.data?.message || "Erreur lors de la suppression");
            setDeleteConfirmOpen(false);
        }
    };

    if (loading) return <div className="loading">Chargement des utilisateurs...</div>;

    return (
        <div className="admin-page">
            <div className="admin-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1>Gestion des Utilisateurs</h1>
                    <p>Gérez les comptes clients et administrateurs</p>
                </div>
                <button
                    className="btn btn-primary"
                    onClick={() => setAddUserModalOpen(true)}
                    style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                    <UserPlus size={20} />
                    Ajouter un utilisateur
                </button>
            </div>

            {error && <div className="error">{error}</div>}
            {message && <div className="success">{message}</div>}

            <div className="data-table">
                <table>
                    <thead>
                        <tr>
                            <th>Nom & Prénom</th>
                            <th>Email</th>
                            <th>Rôle</th>
                            <th>Inscrit le</th>
                            <th>Commandes</th>
                            <th style={{ textAlign: 'center' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {utilisateurs.map(user => (
                            <tr key={user.id}>
                                <td>{user.nom} {user.prenom}</td>
                                <td>{user.email}</td>
                                <td>
                                    <span className={`badge ${user.role === 'ADMIN' ? 'badge-info' : 'badge-secondary'}`}>
                                        {user.role}
                                    </span>
                                </td>
                                <td>{user.dateCreation ? new Date(user.dateCreation).toLocaleDateString() : '-'}</td>
                                <td>{user.nombreCommandes}</td>
                                <td style={{ textAlign: 'center' }}>
                                    <button
                                        className="btn btn-sm btn-danger"
                                        onClick={() => handleDeleteClick(user)}
                                        title="Supprimer"
                                        style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <UserOrdersModal
                isOpen={ordersModalOpen}
                orders={userOrders}
                user={selectedUser}
                onClose={() => setOrdersModalOpen(false)}
            />

            <AddUserModal
                isOpen={addUserModalOpen}
                onClose={() => setAddUserModalOpen(false)}
                onSubmit={handleAddUser}
            />

            <ConfirmDialog
                isOpen={deleteConfirmOpen}
                title="Supprimer l'utilisateur"
                message={`Êtes-vous sûr de vouloir supprimer l'utilisateur "${selectedUser?.email}" ? Cette action est irréversible.`}
                onConfirm={executeDelete}
                onCancel={() => setDeleteConfirmOpen(false)}
                confirmText="Supprimer"
                type="danger"
            />
        </div>
    );
};

export default AdminUtilisateurs;
