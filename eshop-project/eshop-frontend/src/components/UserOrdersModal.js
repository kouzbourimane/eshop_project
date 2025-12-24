import React from 'react';
import ModalPortal from './ModalPortal';

const UserOrdersModal = ({ isOpen, onClose, orders, user }) => {
    if (!isOpen || !orders || !user) return null;

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString();
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case 'EN_ATTENTE': return 'badge-warning';
            case 'CONFIRMEE': return 'badge-success';
            case 'LIVREE': return 'badge-info';
            case 'ANNULEE': return 'badge-danger';
            default: return 'badge-secondary';
        }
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
        maxWidth: '700px',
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
                        <h2>Historique des Commandes</h2>
                        <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer' }}>&times;</button>
                    </div>

                    <p style={{ marginBottom: '20px' }}>
                        Client: <strong>{user.nom} {user.prenom}</strong>
                    </p>

                    {orders.length > 0 ? (
                        <div className="data-table">
                            <table style={{ width: '100%' }}>
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Date</th>
                                        <th>Total</th>
                                        <th>Statut</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {orders.map(order => (
                                        <tr key={order.id}>
                                            <td>#{order.id}</td>
                                            <td>{formatDate(order.dateCommande)}</td>
                                            <td>{order.total.toFixed(2)} €</td>
                                            <td>
                                                <span className={`badge ${getStatusBadge(order.statut)}`}>
                                                    {order.statut}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <p className="loading">Aucune commande trouvée pour cet utilisateur.</p>
                    )}

                    <div className="modal-actions" style={{ marginTop: '20px' }}>
                        <button className="btn btn-secondary" onClick={onClose} style={{ width: '100%' }}>
                            Fermer
                        </button>
                    </div>
                </div>
            </div>
        </ModalPortal>
    );
};

export default UserOrdersModal;
