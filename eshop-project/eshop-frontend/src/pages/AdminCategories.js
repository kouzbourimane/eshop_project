import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import adminService from '../services/adminService';
import CategorieForm from '../components/CategorieForm';
import ConfirmDialog from '../components/ConfirmDialog';

const AdminCategories = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [message, setMessage] = useState(null);

    // Modal states
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingCategory, setEditingCategory] = useState(null);
    const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
    const [categoryToDelete, setCategoryToDelete] = useState(null);

    useEffect(() => {
        loadCategories();
    }, []);

    const loadCategories = async () => {
        try {
            setLoading(true);
            const data = await adminService.getAllCategories();
            setCategories(data);
            setLoading(false);
        } catch (err) {
            setError("Impossible de charger les catégories.");
            setLoading(false);
        }
    };

    const handleCreate = () => {
        setEditingCategory(null);
        setIsFormOpen(true);
        setError(null);
        setMessage(null);
    };

    const handleEdit = (category) => {
        setEditingCategory(category);
        setIsFormOpen(true);
        setError(null);
        setMessage(null);
    };

    const handleDeleteClick = (category) => {
        if (category.nombreProduits > 0) {
            setError(`Impossible de supprimer "${category.nom}" car elle contient ${category.nombreProduits} produits.`);
            setTimeout(() => setError(null), 5000);
            return;
        }
        setCategoryToDelete(category);
        setDeleteConfirmOpen(true);
        setError(null);
        setMessage(null);
    };

    const handleFormSubmit = async (data) => {
        try {
            if (editingCategory) {
                await adminService.updateCategorie(editingCategory.idCategorie, data);
                setMessage("Catégorie mise à jour avec succès");
            } else {
                await adminService.createCategorie(data);
                setMessage("Catégorie créée avec succès");
            }
            setIsFormOpen(false);
            loadCategories();
            setTimeout(() => setMessage(null), 3000);
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || "Une erreur est survenue");
        }
    };

    const handleConfirmDelete = async () => {
        try {
            await adminService.deleteCategorie(categoryToDelete.idCategorie);
            setMessage(`Catégorie "${categoryToDelete.nom}" supprimée avec succès`);
            setDeleteConfirmOpen(false);
            setCategoryToDelete(null);
            loadCategories();
            setTimeout(() => setMessage(null), 3000);
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || "Erreur lors de la suppression");
            setDeleteConfirmOpen(false);
        }
    };

    if (loading) return <div className="loading">Chargement des catégories...</div>;

    return (
        <div className="admin-page">
            <div className="admin-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1>Gestion des Catégories</h1>
                    <p>Gérez les catégories de produits de votre boutique</p>
                </div>
                <button className="btn btn-primary" onClick={handleCreate} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <Plus size={18} /> Nouvelle Catégorie
                </button>
            </div>

            {error && <div className="error">{error}</div>}
            {message && <div className="success">{message}</div>}

            <div className="data-table">
                <table>
                    <thead>
                        <tr>
                            <th>Nom</th>
                            <th>Description</th>
                            <th>Produits</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {categories.map(category => (
                            <tr key={category.idCategorie}>
                                <td><strong>{category.nom}</strong></td>
                                <td>{category.description || '-'}</td>
                                <td>
                                    <span className={`badge ${category.nombreProduits > 0 ? 'badge-info' : 'badge-warning'}`}>
                                        {category.nombreProduits} produits
                                    </span>
                                </td>
                                <td>
                                    <button
                                        className="btn btn-sm btn-primary"
                                        onClick={() => handleEdit(category)}
                                        title="Modifier"
                                        style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}
                                    >
                                        <Edit size={16} /> Modifier
                                    </button>
                                    <button
                                        className="btn btn-sm btn-danger"
                                        onClick={() => handleDeleteClick(category)}
                                        title="Supprimer"
                                        style={{ marginLeft: '5px', display: 'inline-flex', alignItems: 'center', gap: '5px' }}
                                    >
                                        <Trash2 size={16} /> Supprimer
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {categories.length === 0 && (
                            <tr>
                                <td colSpan="4" style={{ textAlign: 'center', padding: '30px' }}>
                                    Aucune catégorie trouvée. Créez-en une nouvelle !
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <CategorieForm
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleFormSubmit}
                initialData={editingCategory}
            />

            <ConfirmDialog
                isOpen={deleteConfirmOpen}
                title="Supprimer une catégorie"
                message={categoryToDelete ? `Êtes-vous sûr de vouloir supprimer la catégorie "${categoryToDelete.nom}" ? Cette action est irréversible.` : ""}
                onConfirm={handleConfirmDelete}
                onCancel={() => setDeleteConfirmOpen(false)}
            />
        </div>
    );
};

export default AdminCategories;
