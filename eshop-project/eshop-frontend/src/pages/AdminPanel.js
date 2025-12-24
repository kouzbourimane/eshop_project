import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link, Navigate } from 'react-router-dom';
import { LayoutDashboard, Grid, ShoppingCart, Package, Users, Home } from 'lucide-react';
import AdminDashboard from './AdminDashboard';
import AdminCategories from './AdminCategories';
import AdminCommandes from './AdminCommandes';
import AdminProduits from './AdminProduits';
import AdminUtilisateurs from './AdminUtilisateurs';
import './AdminPanel.css';

const AdminPanel = () => {
    // Check if user is admin
    const userRole = localStorage.getItem('role');

    if (userRole !== 'ADMIN') {
        return <Navigate to="/" replace />;
    }

    return (
        <div className="admin-panel" style={{ background: '#ffffff' }}>
            <div className="admin-sidebar">
                <h2>Panneau Admin</h2>
                <nav>
                    <Link to="/admin/dashboard" className="nav-link">
                        <LayoutDashboard size={20} className="me-2" /> Tableau de Bord
                    </Link>
                    <Link to="/admin/categories" className="nav-link">
                        <Grid size={20} className="me-2" /> Catégories
                    </Link>
                    <Link to="/admin/commandes" className="nav-link">
                        <ShoppingCart size={20} className="me-2" /> Commandes
                    </Link>
                    <Link to="/admin/produits" className="nav-link">
                        <Package size={20} className="me-2" /> Produits
                    </Link>
                    <Link to="/admin/utilisateurs" className="nav-link">
                        <Users size={20} className="me-2" /> Utilisateurs
                    </Link>
                    <Link to="/Products" className="nav-link nav-link-home">
                        <Home size={20} className="me-2" /> Retour au Site
                    </Link>
                </nav>
            </div>

            <div className="admin-content" style={{ background: '#f8f9fa' }}>
                <Routes>
                    <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
                    <Route path="/dashboard" element={<AdminDashboard />} />
                    <Route path="/categories" element={<AdminCategories />} />
                    <Route path="/commandes" element={<AdminCommandes />} />
                    <Route path="/produits" element={<AdminProduits />} />
                    <Route path="/utilisateurs" element={<AdminUtilisateurs />} />
                </Routes>
            </div>
        </div>
    );
};

export default AdminPanel;
