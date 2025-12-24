import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Edit, BarChart, Eye, EyeOff, AlertTriangle, Plus, Trash2 } from 'lucide-react';
import adminService from '../services/adminService';
import StockAdjustmentModal from '../components/StockAdjustmentModal';
import ProductSalesModal from '../components/ProductSalesModal';
import AddProductModal from '../components/AddProductModal';

const AdminProduits = () => {
    const [produits, setProduits] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [message, setMessage] = useState(null);

    // Filter
    const [activeFilter, setActiveFilter] = useState('ALL'); // ALL, ACTIVE, INACTIVE, OUT_OF_STOCK

    // Modals
    const [stockModalOpen, setStockModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [salesModalOpen, setSalesModalOpen] = useState(false);
    const [salesData, setSalesData] = useState(null);
    const [addModalOpen, setAddModalOpen] = useState(false);

    useEffect(() => {
        loadProduits();
    }, []);

    const loadProduits = async () => {
        try {
            setLoading(true);
            const data = await adminService.getAllProducts();
            setProduits(data);
            setLoading(false);
        } catch (err) {
            console.error(err); // Log error for debugging
            setError("Impossible de charger les produits.");
            setLoading(false);
        }
    };

    const handleStockClick = (product) => {
        setSelectedProduct(product);
        setStockModalOpen(true);
        setMessage(null);
        setError(null);
    };

    const handleSalesClick = async (product) => {
        try {
            const data = await adminService.getVentesProduit(product.id);
            setSalesData(data);
            setSalesModalOpen(true);
        } catch (err) {
            setError("Impossible de charger les statistiques de vente.");
        }
    };

    const handleStockSubmit = async (id, quantite) => {
        try {
            await adminService.ajusterStock(id, quantite);
            setMessage(`Stock mis à jour pour "${selectedProduct.nom || selectedProduct.titre}"`);
            setStockModalOpen(false);
            loadProduits();
            setTimeout(() => setMessage(null), 3000);
        } catch (err) {
            setError(err.response?.data?.message || "Erreur lors de la mise à jour du stock");
            setStockModalOpen(false);
        }
    };

    const handleToggleActive = async (product) => {
        try {
            await adminService.toggleProduitActif(product.id);
            const status = product.actif ? "désactivé" : "activé";
            setMessage(`Produit "${product.nom || product.titre}" ${status} avec succès`);
            loadProduits();
            setTimeout(() => setMessage(null), 3000);
        } catch (err) {
            setError(err.response?.data?.message || "Erreur lors du changement de statut");
        }
    };

    const handleProductAdded = () => {
        setMessage("Nouveau produit ajouté avec succès !");
        loadProduits();
        setTimeout(() => setMessage(null), 3000);
    };

    const handleDeleteClick = async (product) => {
        if (window.confirm(`Êtes-vous sûr de vouloir supprimer le produit "${product.nom || product.titre}" ? Cette action est irréversible.`)) {
            try {
                await adminService.deleteProduit(product.id);
                setMessage("Produit supprimé avec succès.");
                loadProduits();
                setTimeout(() => setMessage(null), 3000);
            } catch (err) {
                setError("Impossible de supprimer le produit. Il est peut-être lié à des commandes existantes.");
            }
        }
    };

    const getFilteredProduits = () => {
        return produits.filter(p => {
            if (activeFilter === 'ALL') return true;
            if (activeFilter === 'ACTIVE') return p.actif;
            if (activeFilter === 'INACTIVE') return !p.actif;
            if (activeFilter === 'OUT_OF_STOCK') return p.quantiteStock === 0;
            return true;
        });
    };

    if (loading) return <div className="loading">Chargement des produits...</div>;

    return (
        <div className="admin-page">
            <div className="admin-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1>Gestion des Produits</h1>
                    <p>Gérez votre catalogue, les stocks et la visibilité des produits</p>
                </div>
                <button
                    className="btn btn-primary"
                    onClick={() => setAddModalOpen(true)}
                    style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                    <Plus size={20} /> Ajouter un produit
                </button>
            </div>

            {error && <div className="error">{error}</div>}
            {message && <div className="success">{message}</div>}

            <div className="filters" style={{ marginBottom: '20px' }}>
                <button
                    className={`btn ${activeFilter === 'ALL' ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => setActiveFilter('ALL')}
                >
                    Tous
                </button>
                <button
                    className={`btn ${activeFilter === 'ACTIVE' ? 'btn-success' : 'btn-secondary'}`}
                    onClick={() => setActiveFilter('ACTIVE')}
                    style={{ marginLeft: '10px' }}
                >
                    Actifs
                </button>
                <button
                    className={`btn ${activeFilter === 'INACTIVE' ? 'btn-secondary' : 'btn-secondary'}`}
                    onClick={() => setActiveFilter('INACTIVE')}
                    style={{ marginLeft: '10px' }}
                >
                    Inactifs
                </button>
                <button
                    className={`btn ${activeFilter === 'OUT_OF_STOCK' ? 'btn-danger' : 'btn-secondary'}`}
                    onClick={() => setActiveFilter('OUT_OF_STOCK')}
                    style={{ marginLeft: '10px' }}
                >
                    En Rupture
                </button>
            </div>

            <div className="data-table">
                <table>
                    <thead>
                        <tr>
                            <th>Image</th>
                            <th>Nom</th>
                            <th>Prix</th>
                            <th>Stock</th>
                            <th>Statut</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {getFilteredProduits().map(product => (
                            <tr key={product.id}>
                                <td>
                                    {product.image || product.imageUrl ? (
                                        <img
                                            src={product.image || product.imageUrl}
                                            alt={product.nom}
                                            style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px' }}
                                        />
                                    ) : (
                                        <div style={{ width: '40px', height: '40px', background: '#eee', borderRadius: '4px' }}></div>
                                    )}
                                </td>
                                <td>
                                    <div><strong>{product.titre || product.nom}</strong></div>
                                    <small style={{ color: '#7f8c8d' }}>{product.categorie?.nom || 'Sans catégorie'}</small>
                                </td>
                                <td>{product.prix.toFixed(2)} €</td>
                                <td>
                                    <span style={{
                                        color: product.quantiteStock === 0 ? '#e74c3c' : (product.quantiteStock < 10 ? '#f39c12' : '#27ae60'),
                                        fontWeight: 'bold'
                                    }}>
                                        {product.quantiteStock}
                                    </span>
                                </td>
                                <td>
                                    <span className={`badge ${product.actif ? 'badge-success' : 'badge-secondary'}`}>
                                        {product.actif ? 'ACTIF' : 'INACTIF'}
                                    </span>
                                </td>
                                <td>
                                    <button
                                        className="btn btn-sm btn-primary"
                                        onClick={() => handleStockClick(product)}
                                        title="Ajuster Stock"
                                        style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}
                                    >
                                        <Edit size={16} /> Stock
                                    </button>

                                    <button
                                        className={`btn btn-sm ${product.actif ? 'btn-warning' : 'btn-success'}`}
                                        onClick={() => handleToggleActive(product)}
                                        title={product.actif ? "Désactiver" : "Activer"}
                                        style={{ marginLeft: '5px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                                    >
                                        {product.actif ? <EyeOff size={16} /> : <Eye size={16} />}
                                    </button>

                                    <button
                                        className="btn btn-sm btn-danger"
                                        onClick={() => handleDeleteClick(product)}
                                        title="Supprimer"
                                        style={{ marginLeft: '5px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <StockAdjustmentModal
                isOpen={stockModalOpen}
                onClose={() => setStockModalOpen(false)}
                onSubmit={handleStockSubmit}
                product={selectedProduct}
            />

            <ProductSalesModal
                isOpen={salesModalOpen}
                onClose={() => setSalesModalOpen(false)}
                salesData={salesData}
            />

            <AddProductModal
                isOpen={addModalOpen}
                onClose={() => setAddModalOpen(false)}
                onProductAdded={handleProductAdded}
            />
        </div>
    );
};

export default AdminProduits;
