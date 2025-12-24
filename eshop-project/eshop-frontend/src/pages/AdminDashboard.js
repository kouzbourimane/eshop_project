import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import adminService from '../services/adminService';
import StatsCard from '../components/StatsCard';

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        loadDashboardStats();
    }, []);

    const loadDashboardStats = async () => {
        try {
            setLoading(true);
            const data = await adminService.getDashboardStats();
            setStats(data);
            setLoading(false);
        } catch (err) {
            setError("Erreur lors du chargement des statistiques.");
            setLoading(false);
            console.error(err);
        }
    };

    if (loading) return <div className="loading">Chargement du tableau de bord...</div>;
    if (error) return <div className="error">{error}</div>;
    if (!stats) return null;

    return (
        <div className="admin-dashboard">
            <div className="admin-header">
                <h1>Tableau de Bord</h1>
                <p>Aperçu de l'activité de votre boutique</p>
            </div>

            <div className="stats-grid">
                <StatsCard
                    title="Total Commandes"
                    value={stats.totalCommandes}
                    icon="icon-cart"
                    color="#1e3a8a"
                    subtext={`${stats.commandesEnAttente} en attente`}
                />
                <StatsCard
                    title="Revenu Total"
                    value={`${stats.revenuTotal.toFixed(2)} €`}
                    icon="icon-money"
                    color="#27ae60"
                    subtext={`${stats.revenuMois.toFixed(2)} € ce mois`}
                />
                <StatsCard
                    title="Clients"
                    value={stats.totalClients}
                    icon="icon-users"
                    color="#f39c12"
                />
                <StatsCard
                    title="Produits en Rupture"
                    value={stats.produitsEnRupture.length}
                    icon="icon-alert"
                    color="#e74c3c"
                />
            </div>

            <div className="dashboard-content">
                <div className="dashboard-section">
                    <h3 style={{ color: '#1F2937', marginBottom: '15px' }}>Produits les plus vendus</h3>
                    {stats.topProduits && stats.topProduits.length > 0 ? (
                        <div className="data-table">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Produit</th>
                                        <th>Vendus</th>
                                        <th>Revenu</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {stats.topProduits.map(produit => (
                                        <tr key={produit.id}>
                                            <td>{produit.nom}</td>
                                            <td>{produit.quantiteVendue}</td>
                                            <td>{produit.revenuGenere.toFixed(2)} €</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <p>Aucune donnée de vente disponible.</p>
                    )}
                </div>

                <div className="dashboard-section">
                    <h3 style={{ color: '#1F2937', marginBottom: '15px' }}>Produits en rupture de stock</h3>
                    {stats.produitsEnRupture && stats.produitsEnRupture.length > 0 ? (
                        <div className="data-table">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Produit</th>
                                        <th>Catégorie</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {stats.produitsEnRupture.map(produit => (
                                        <tr key={produit.id}>
                                            <td>{produit.nom}</td>
                                            <td>{produit.categorie}</td>
                                            <td>
                                                <Link to="/admin/produits" className="btn btn-sm btn-warning">Gérer</Link>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <p className="success">Aucun produit en rupture de stock.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
