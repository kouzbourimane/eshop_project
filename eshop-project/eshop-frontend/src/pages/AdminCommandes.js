import React, { useState, useEffect } from 'react';
import { Eye, Check, X } from 'lucide-react';
import adminService from '../services/adminService';
import CommandeDetails from '../components/CommandeDetails';
import ConfirmDialog from '../components/ConfirmDialog';

const AdminCommandes = () => {
    const [commandes, setCommandes] = useState([]);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [message, setMessage] = useState(null);
    const [filter, setFilter] = useState('ALL'); // ALL, EN_ATTENTE, CONFIRMEE, ANNULEE

    // Modal states
    const [selectedCommande, setSelectedCommande] = useState(null);
    const [detailsOpen, setDetailsOpen] = useState(false);

    const [confirmActionOpen, setConfirmActionOpen] = useState(false);
    const [cancelActionOpen, setCancelActionOpen] = useState(false);
    const [deliveryActionOpen, setDeliveryActionOpen] = useState(false);
    const [actionCommandeId, setActionCommandeId] = useState(null);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            setLoading(true);
            const [commandesData, statsData] = await Promise.all([
                adminService.getAllCommandes(),
                adminService.getStatistiquesCommandes()
            ]);
            setCommandes(commandesData);
            setStats(statsData);
            setError(null);
        } catch (err) {
            console.error("Erreur lors du chargement des données", err);
            setError("Impossible de charger les commandes. Veuillez réessayer.");
        } finally {
            setLoading(false);
        }
    };

    const handleViewDetails = async (id) => {
        try {
            const details = await adminService.getCommandeDetails(id);
            setSelectedCommande(details);
            setDetailsOpen(true);
        } catch (err) {
            console.error("Erreur lors du chargement des détails", err);
            setError("Impossible de charger les détails de la commande.");
        }
    };

    const handleConfirmClick = (id) => {
        setActionCommandeId(id);
        setConfirmActionOpen(true);
        setDetailsOpen(false);
    };

    const handleCancelClick = (id) => {
        setActionCommandeId(id);
        setCancelActionOpen(true);
        setDetailsOpen(false);
    };

    const executeConfirmCommande = async () => {
        try {
            await adminService.confirmerCommande(actionCommandeId);
            setMessage("Commande confirmée avec succès.");
            setConfirmActionOpen(false);
            loadData();
            setTimeout(() => setMessage(null), 3000);
        } catch (err) {
            setError(err.response?.data?.message || "Erreur lors de la confirmation");
            setConfirmActionOpen(false);
        }
    };

    const executeCancelCommande = async () => {
        try {
            await adminService.annulerCommande(actionCommandeId);
            setMessage("Commande annulée avec succès.");
            setCancelActionOpen(false);
            loadData();
            setTimeout(() => setMessage(null), 3000);
        } catch (err) {
            setError(err.response?.data?.message || "Erreur lors de l'annulation");
            setCancelActionOpen(false);
        }
    };

    const handleDeliveryClick = (id) => {
        setActionCommandeId(id);
        setDeliveryActionOpen(true);
        setDetailsOpen(false);
    };

    const executeDeliveryCommande = async () => {
        try {
            await adminService.livrerCommande(actionCommandeId);
            setMessage("Commande marquée comme livrée avec succès.");
            setDeliveryActionOpen(false);
            loadData();
            setTimeout(() => setMessage(null), 3000);
        } catch (err) {
            setError(err.response?.data?.message || "Erreur lors de la mise à jour");
            setDeliveryActionOpen(false);
        }
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case 'EN_ATTENTE': return 'badge-warning';
            case 'CONFIRMEE': return 'badge-success';
            case 'LIVREE': return 'badge-info';
            case 'ANNULEE': return 'badge-danger';
            case 'REMBOURSEE': return 'badge-dark';
            default: return 'badge-secondary';
        }
    };

    const filteredCommandes = commandes.filter(cmd => {
        if (filter === 'ALL') return true;
        return cmd.statut === filter;
    });

    if (loading) return <div className="loading">Chargement des commandes...</div>;

    return (
        <div className="admin-page">
            <div className="admin-header">
                <h1>Gestion des Commandes</h1>
                <p>Suivez et gérez les commandes clients</p>

                {stats && (
                    <div className="stats-grid" style={{ marginTop: '20px', gridTemplateColumns: 'repeat(5, 1fr)' }}>
                        <div className="stat-card" style={{ padding: '15px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <div className="label" style={{ fontSize: '12px', color: '#6B7280', marginBottom: '5px' }}>Total</div>
                            <div className="value" style={{ fontSize: '20px', color: '#1e3a8a', fontWeight: 'bold' }}>{stats.totalCommandes}</div>
                        </div>
                        <div className="stat-card" style={{ padding: '15px', borderLeft: '4px solid #f39c12', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <div className="label" style={{ fontSize: '12px', color: '#6B7280', marginBottom: '5px' }}>En Attente</div>
                            <div className="value" style={{ fontSize: '20px', color: '#f39c12', fontWeight: 'bold' }}>{stats.commandesEnAttente}</div>
                        </div>
                        <div className="stat-card" style={{ padding: '15px', borderLeft: '4px solid #27ae60', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <div className="label" style={{ fontSize: '12px', color: '#6B7280', marginBottom: '5px' }}>Confirmées</div>
                            <div className="value" style={{ fontSize: '20px', color: '#27ae60', fontWeight: 'bold' }}>{stats.commandesConfirmees}</div>
                        </div>
                        <div className="stat-card" style={{ padding: '15px', borderLeft: '4px solid #17a2b8', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <div className="label" style={{ fontSize: '12px', color: '#6B7280', marginBottom: '5px' }}>Livrées</div>
                            <div className="value" style={{ fontSize: '20px', color: '#17a2b8', fontWeight: 'bold' }}>{stats.commandesLivrees}</div>
                        </div>
                        <div className="stat-card" style={{ padding: '15px', borderLeft: '4px solid #e74c3c', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <div className="label" style={{ fontSize: '12px', color: '#6B7280', marginBottom: '5px' }}>Annulées</div>
                            <div className="value" style={{ fontSize: '20px', color: '#e74c3c', fontWeight: 'bold' }}>{stats.commandesAnnulees}</div>
                        </div>
                    </div>
                )}
            </div>

            {error && <div className="error">{error}</div>}
            {message && <div className="success">{message}</div>}

            <div className="filters" style={{ marginBottom: '20px' }}>
                <button
                    className={`btn ${filter === 'ALL' ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => setFilter('ALL')}
                >
                    Toutes
                </button>
                <button
                    className={`btn ${filter === 'EN_ATTENTE' ? 'btn-warning' : 'btn-secondary'}`}
                    onClick={() => setFilter('EN_ATTENTE')}
                    style={{ marginLeft: '10px' }}
                >
                    En Attente
                </button>
                <button
                    className={`btn ${filter === 'CONFIRMEE' ? 'btn-success' : 'btn-secondary'}`}
                    onClick={() => setFilter('CONFIRMEE')}
                    style={{ marginLeft: '10px' }}
                >
                    Confirmées
                </button>
                <button
                    className={`btn ${filter === 'LIVREE' ? 'btn-info' : 'btn-secondary'}`}
                    onClick={() => setFilter('LIVREE')}
                    style={{ marginLeft: '10px' }}
                >
                    Livrées
                </button>
                <button
                    className={`btn ${filter === 'ANNULEE' ? 'btn-danger' : 'btn-secondary'}`}
                    onClick={() => setFilter('ANNULEE')}
                    style={{ marginLeft: '10px' }}
                >
                    Annulées
                </button>
            </div>

            <div className="data-table">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Date</th>
                            <th>Client</th>
                            <th>Total</th>
                            <th>Articles</th>
                            <th>Statut</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredCommandes.map(cmd => (
                            <tr key={cmd.id}>
                                <td>#{cmd.id}</td>
                                <td>{new Date(cmd.dateCommande).toLocaleDateString()}</td>
                                <td>
                                    <div>{cmd.clientNom}</div>
                                    <small style={{ color: '#7f8c8d' }}>{cmd.clientEmail}</small>
                                </td>
                                <td>{cmd.total.toFixed(2)} €</td>
                                <td>{cmd.nombreArticles}</td>
                                <td>
                                    <span className={`badge ${getStatusBadge(cmd.statut)}`}>
                                        {cmd.statut}
                                    </span>
                                </td>
                                <td>
                                    <button
                                        className="btn btn-sm btn-primary"
                                        onClick={() => handleViewDetails(cmd.id)}
                                        title="Voir détails"
                                        style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}
                                    >
                                        <Eye size={16} /> Détails
                                    </button>
                                    {cmd.statut === 'EN_ATTENTE' && (
                                        <>
                                            <button
                                                className="btn btn-sm btn-success"
                                                onClick={() => handleConfirmClick(cmd.id)}
                                                title="Confirmer"
                                                style={{ marginLeft: '5px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                                            >
                                                <Check size={16} />
                                            </button>
                                            <button
                                                className="btn btn-sm btn-danger"
                                                onClick={() => handleCancelClick(cmd.id)}
                                                title="Annuler"
                                                style={{ marginLeft: '5px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                                            >
                                                <X size={16} />
                                            </button>
                                        </>
                                    )}
                                    {cmd.statut === 'CONFIRMEE' && (
                                        <button
                                            className="btn btn-sm btn-info"
                                            onClick={() => handleDeliveryClick(cmd.id)}
                                            title="Marquer comme livrée"
                                            style={{ marginLeft: '5px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}
                                        >
                                            <Check size={16} /> Livrer
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Modals */}
            <CommandeDetails
                isOpen={detailsOpen}
                commande={selectedCommande}
                onClose={() => setDetailsOpen(false)}
                onConfirm={handleConfirmClick}
                onCancel={handleCancelClick}
            />

            <ConfirmDialog
                isOpen={confirmActionOpen}
                title="Confirmer la commande"
                message="Êtes-vous sûr de vouloir confirmer cette commande ? Le stock des produits sera décrémenté."
                onConfirm={executeConfirmCommande}
                onCancel={() => setConfirmActionOpen(false)}
                confirmText="Confirmer la commande"
                type="success"
            />

            <ConfirmDialog
                isOpen={deliveryActionOpen}
                title="Marquer comme livrée"
                message="Êtes-vous sûr de vouloir marquer cette commande comme livrée ? Le statut passera à LIVREE."
                onConfirm={executeDeliveryCommande}
                onCancel={() => setDeliveryActionOpen(false)}
                confirmText="Confirmer la livraison"
                type="info"
            />

            <ConfirmDialog
                isOpen={cancelActionOpen}
                title="Annuler la commande"
                message="Êtes-vous sûr de vouloir annuler cette commande ? Si elle était confirmée, le stock sera restauré."
                onConfirm={executeCancelCommande}
                onCancel={() => setCancelActionOpen(false)}
                confirmText="Annuler la commande"
                type="danger"
            />
        </div>
    );
};

export default AdminCommandes;
