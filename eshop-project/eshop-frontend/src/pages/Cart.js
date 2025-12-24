import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag, CreditCard, CheckCircle } from 'lucide-react';
import api from '../services/api';
import '../App.css';

function Cart() {
    const navigate = useNavigate();
    const [cart, setCart] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCart();
    }, []);

    const fetchCart = async () => {
        try {
            const response = await api.get('/api/panier');
            setCart(response.data);
            setLoading(false);
        } catch (error) {
            console.error("Erreur chargement panier", error);
            setLoading(false);
        }
    };

    const updateQuantity = async (itemId, newQuantity) => {
        if (newQuantity < 1) return;
        try {
            await api.put(`/api/panier/update/${itemId}`, { quantite: newQuantity });
            fetchCart();
        } catch (error) {
            console.error("Erreur mise à jour quantité", error);
        }
    };

    const removeItem = async (itemId) => {
        if (!window.confirm("Voulez-vous retirer cet article ?")) return;
        try {
            await api.delete(`/api/panier/remove/${itemId}`);
            fetchCart();
        } catch (error) {
            console.error("Erreur suppression article", error);
        }
    };

    const [showCheckout, setShowCheckout] = useState(false);
    const [isOrderPlaced, setIsOrderPlaced] = useState(false);
    const [orderResponse, setOrderResponse] = useState(null);
    const [checkoutForm, setCheckoutForm] = useState({
        adresseLivraison: '',
        telephone: '',
        methodePaiement: 'LIVRAISON'
    });

    const handleCheckoutClick = () => {
        setShowCheckout(true);
    };

    const handleInputChange = (e) => {
        setCheckoutForm({
            ...checkoutForm,
            [e.target.name]: e.target.value
        });
    };

    const handleCheckoutSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await api.post('/api/commandes/valider', checkoutForm);
            setOrderResponse(response.data); // Store order response with pdfUrl
            setShowCheckout(false);
            setIsOrderPlaced(true);
            setCart(null); // Clear cart locally
        } catch (error) {
            console.error("Erreur validation commande", error);
            alert("Erreur lors de la validation de la commande");
        }
    };

    if (loading) {
        return (
            <div className="min-vh-100 d-flex justify-content-center align-items-center">
                <div className="spinner-border text-dark" role="status">
                    <span className="visually-hidden">Chargement...</span>
                </div>
            </div>
        );
    }

    if (isOrderPlaced) {
        return (
            <div className="min-vh-100 d-flex align-items-center justify-content-center" style={{ background: 'linear-gradient(135deg, #EEF2FF 0%, #E0E7FF 100%)' }}>
                <div className="text-center animate-slide-up p-5">
                    <div className="mb-4" style={{ color: '#10B981' }}>
                        <CheckCircle size={80} strokeWidth={1.5} />
                    </div>
                    <h2 className="display-6 fw-bold mb-3" style={{ color: '#1F2937' }}>Commande Confirmée !</h2>
                    <p className="text-muted mb-5 fs-5 fw-light">
                        Merci pour votre achat. Votre commande a été enregistrée avec succès.
                    </p>
                    <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
                        {orderResponse && orderResponse.pdfUrl && (
                            <a
                                href={`http://localhost:8082${orderResponse.pdfUrl}`}
                                download
                                className="btn px-5 py-3 d-inline-flex align-items-center justify-content-center fw-semibold"
                                style={{
                                    backgroundColor: '#10B981',
                                    color: 'white',
                                    borderRadius: '0.5rem',
                                    border: 'none',
                                    transition: 'all 0.2s',
                                    boxShadow: '0 4px 6px -1px rgba(16, 185, 129, 0.3)'
                                }}
                                onMouseEnter={(e) => {
                                    e.target.style.backgroundColor = '#059669';
                                    e.target.style.transform = 'translateY(-2px)';
                                    e.target.style.boxShadow = '0 10px 15px -3px rgba(16, 185, 129, 0.4)';
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.backgroundColor = '#10B981';
                                    e.target.style.transform = 'translateY(0)';
                                    e.target.style.boxShadow = '0 4px 6px -1px rgba(16, 185, 129, 0.3)';
                                }}
                            >
                                <CreditCard size={20} className="me-2" />
                                Télécharger la facture
                            </a>
                        )}
                        <button
                            onClick={() => navigate('/products')}
                            className="btn px-5 py-3 d-inline-flex align-items-center justify-content-center fw-semibold"
                            style={{
                                backgroundColor: '#4F46E5',
                                color: 'white',
                                borderRadius: '0.5rem',
                                border: 'none',
                                transition: 'all 0.2s',
                                boxShadow: '0 4px 6px -1px rgba(79, 70, 229, 0.3)'
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.backgroundColor = '#4338CA';
                                e.target.style.transform = 'translateY(-2px)';
                                e.target.style.boxShadow = '0 10px 15px -3px rgba(79, 70, 229, 0.4)';
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.backgroundColor = '#4F46E5';
                                e.target.style.transform = 'translateY(0)';
                                e.target.style.boxShadow = '0 4px 6px -1px rgba(79, 70, 229, 0.3)';
                            }}
                        >
                            <ArrowLeft size={20} className="me-2" />
                            Continuer mes achats
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    if (!cart || !cart.items || cart.items.length === 0) {
        return (
            <div className="min-vh-100 bg-light d-flex align-items-center justify-content-center">
                <div className="text-center animate-slide-up">
                    <ShoppingBag size={64} className="text-muted mb-4" strokeWidth={1} />
                    <h2 className="fw-light mb-3">Votre panier est vide</h2>
                    <p className="text-muted mb-4">Découvrez nos produits et commencez vos achats.</p>
                    <button
                        onClick={() => navigate('/products')}
                        className="btn btn-dark px-4 py-3 rounded-0 d-inline-flex align-items-center"
                    >
                        <ArrowLeft size={20} className="me-2" />
                        Retourner à la boutique
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-vh-100" style={{ background: '#f8f9fa' }}>
            <div className="container py-5">
                {/* Header */}
                <div className="d-flex align-items-center mb-4 animate-slide-up">
                    <button
                        onClick={() => navigate('/products')}
                        className="btn btn-link p-0 me-3"
                        style={{ color: '#1e3a8a', textDecoration: 'none' }}
                    >
                        <ArrowLeft size={28} />
                    </button>
                    <h1 className="display-6 fw-bold mb-0" style={{ color: '#1F2937' }}>Mon Panier</h1>
                </div>

                <div className="row g-5">
                    {/* Cart Items */}
                    <div className="col-lg-8 animate-entry delay-100">
                        <div className="d-flex flex-column gap-4">
                            {cart.items.map((item) => (
                                <div key={item.id} className="bg-white rounded-3 p-4 shadow-sm" style={{ border: '1px solid #e5e7eb', transition: 'all 0.2s' }}>
                                    <div className="d-flex align-items-center">
                                        {/* Image */}
                                        <div className="flex-shrink-0 bg-light rounded-3 d-flex align-items-center justify-content-center" style={{ width: '120px', height: '120px' }}>
                                            {item.produit && item.produit.imageUrl ? (
                                                <img
                                                    src={`http://localhost:8082/images/${item.produit.imageUrl}`}
                                                    alt={item.produit.nom}
                                                    className="img-fluid rounded-3"
                                                    style={{ maxHeight: '90%', maxWidth: '90%', objectFit: 'contain' }}
                                                    onError={(e) => {
                                                        e.target.style.display = 'none';
                                                    }}
                                                />
                                            ) : (
                                                <ShoppingBag className="text-muted opacity-25" size={40} />
                                            )}
                                        </div>

                                        {/* Product Details */}
                                        <div className="flex-grow-1 ms-4">
                                            <h5 className="fw-bold mb-2" style={{ color: '#1F2937' }}>
                                                {item.produit ? item.produit.nom : 'Produit inconnu'}
                                            </h5>
                                            <p className="text-muted small mb-2">
                                                Réf: {item.produit ? item.produit.id : '-'}
                                            </p>
                                            <div className="text-muted small">
                                                Prix unitaire: <span className="fw-semibold">{item.produit ? item.produit.prix.toFixed(2) : 0} DH</span>
                                            </div>
                                        </div>

                                        {/* Quantity Controls */}
                                        <div className="d-flex flex-column align-items-center mx-4">
                                            <div className="d-inline-flex align-items-center bg-light rounded-3 p-2" style={{ border: '1px solid #e5e7eb' }}>
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantite - 1)}
                                                    className="btn btn-sm rounded-circle shadow-none"
                                                    style={{ width: '32px', height: '32px', padding: 0 }}
                                                    disabled={item.quantite <= 1}
                                                >
                                                    <Minus size={16} />
                                                </button>
                                                <span className="mx-3 fw-bold" style={{ color: '#1F2937' }}>{item.quantite}</span>
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantite + 1)}
                                                    className="btn btn-sm rounded-circle shadow-none"
                                                    style={{ width: '32px', height: '32px', padding: 0 }}
                                                    disabled={item.produit && item.quantite >= item.produit.quantiteStock}
                                                >
                                                    <Plus size={16} />
                                                </button>
                                            </div>
                                        </div>

                                        {/* Price & Remove */}
                                        <div className="text-end">
                                            <div className="fw-bold fs-4 mb-3" style={{ color: '#1e3a8a' }}>{item.sousTotal?.toFixed(2)} DH</div>
                                            <button
                                                onClick={() => removeItem(item.id)}
                                                className="btn btn-link text-danger p-0 text-decoration-none d-flex align-items-center justify-content-end small"
                                                style={{ opacity: 0.7, transition: 'opacity 0.2s' }}
                                                onMouseEnter={(e) => e.currentTarget.style.opacity = 1}
                                                onMouseLeave={(e) => e.currentTarget.style.opacity = 0.7}
                                            >
                                                <Trash2 size={16} className="me-1" />
                                                Retirer
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Summary */}
                    <div className="col-lg-4 animate-entry delay-200">
                        <div className="bg-white rounded-3 p-4 shadow-sm position-sticky" style={{ top: '20px', border: '1px solid #e5e7eb' }}>
                            <h4 className="fw-bold mb-4" style={{ color: '#1F2937' }}>Résumé</h4>

                            <div className="d-flex justify-content-between mb-3 pb-3" style={{ borderBottom: '1px solid #e5e7eb' }}>
                                <span className="text-muted">Sous-total</span>
                                <span className="fw-semibold">{cart.totalPanier?.toFixed(2)} DH</span>
                            </div>
                            <div className="d-flex justify-content-between mb-4 pb-4" style={{ borderBottom: '1px solid #e5e7eb' }}>
                                <span className="text-muted">Livraison</span>
                                <span className="fw-bold" style={{ color: '#10B981' }}>Gratuite</span>
                            </div>

                            <div className="d-flex justify-content-between mb-4">
                                <span className="fs-5 fw-bold" style={{ color: '#1F2937' }}>Total</span>
                                <span className="fs-3 fw-bold" style={{ color: '#1e3a8a' }}>{cart.totalPanier?.toFixed(2)} DH</span>
                            </div>

                            <button
                                onClick={handleCheckoutClick}
                                className="btn w-100 py-3 shadow-sm d-flex align-items-center justify-content-center fw-semibold"
                                style={{
                                    background: 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 100%)',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '0.5rem',
                                    transition: 'all 0.2s',
                                    fontSize: '1.1rem'
                                }}
                                onMouseEnter={(e) => {
                                    e.target.style.background = 'linear-gradient(135deg, #1e40af 0%, #2563eb 100%)';
                                    e.target.style.transform = 'translateY(-2px)';
                                    e.target.style.boxShadow = '0 8px 16px rgba(30, 58, 138, 0.3)';
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.background = 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 100%)';
                                    e.target.style.transform = 'translateY(0)';
                                    e.target.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
                                }}
                            >
                                <CreditCard size={20} className="me-2" />
                                Passer la commande
                            </button>

                            <div className="text-center mt-4 text-muted small">
                                <CheckCircle size={16} className="me-1" style={{ color: '#10B981' }} />
                                Paiement 100% sécurisé
                                <div className="mt-1">Livraison sous 24-48h</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Checkout Modal */}
            {showCheckout && (
                <div className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
                    style={{
                        background: 'rgba(0, 0, 0, 0.5)',
                        zIndex: 9999,
                        backdropFilter: 'blur(4px)'
                    }}>
                    <div className="bg-white rounded-3 shadow-lg animate-slide-up"
                        style={{
                            maxWidth: '500px',
                            width: '90%',
                            maxHeight: '90vh',
                            overflow: 'auto'
                        }}>
                        {/* Header */}
                        <div className="d-flex justify-content-between align-items-center p-4 border-bottom">
                            <h4 className="fw-bold mb-0" style={{ color: '#1F2937' }}>Finaliser la commande</h4>
                            <button
                                onClick={() => setShowCheckout(false)}
                                className="btn-close"
                                aria-label="Close"
                            ></button>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleCheckoutSubmit} className="p-4">
                            <div className="mb-4">
                                <label className="form-label fw-semibold" style={{ color: '#374151' }}>
                                    Adresse de livraison
                                </label>
                                <textarea
                                    name="adresseLivraison"
                                    value={checkoutForm.adresseLivraison}
                                    onChange={handleInputChange}
                                    className="form-control"
                                    rows="3"
                                    placeholder="Votre adresse complète..."
                                    required
                                    style={{
                                        borderColor: '#e5e7eb',
                                        borderRadius: '0.5rem',
                                        fontSize: '0.95rem'
                                    }}
                                />
                            </div>

                            <div className="mb-4">
                                <label className="form-label fw-semibold" style={{ color: '#374151' }}>
                                    Téléphone
                                </label>
                                <input
                                    type="tel"
                                    name="telephone"
                                    value={checkoutForm.telephone}
                                    onChange={handleInputChange}
                                    className="form-control"
                                    placeholder="06..."
                                    required
                                    style={{
                                        borderColor: '#e5e7eb',
                                        borderRadius: '0.5rem',
                                        fontSize: '0.95rem'
                                    }}
                                />
                            </div>

                            <div className="mb-4">
                                <label className="form-label fw-semibold" style={{ color: '#374151' }}>
                                    Méthode de paiement
                                </label>
                                <select
                                    name="methodePaiement"
                                    value={checkoutForm.methodePaiement}
                                    onChange={handleInputChange}
                                    className="form-select"
                                    style={{
                                        borderColor: '#e5e7eb',
                                        borderRadius: '0.5rem',
                                        fontSize: '0.95rem'
                                    }}
                                >
                                    <option value="LIVRAISON">Paiement à la livraison</option>
                                    <option value="CARTE">Carte Bancaire</option>
                                    <option value="PAYPAL">PayPal</option>
                                </select>
                            </div>

                            {/* Total */}
                            <div className="bg-light rounded-3 p-3 mb-4">
                                <div className="d-flex justify-content-between align-items-center">
                                    <span className="fw-semibold" style={{ color: '#6B7280' }}>Total à payer</span>
                                    <span className="fs-4 fw-bold" style={{ color: '#1e3a8a' }}>
                                        {cart.totalPanier?.toFixed(2)} DH
                                    </span>
                                </div>
                            </div>

                            {/* Buttons */}
                            <div className="d-flex gap-3">
                                <button
                                    type="button"
                                    onClick={() => setShowCheckout(false)}
                                    className="btn flex-fill py-2"
                                    style={{
                                        backgroundColor: 'transparent',
                                        color: '#6B7280',
                                        border: '1px solid #e5e7eb',
                                        borderRadius: '0.5rem',
                                        fontWeight: '600'
                                    }}
                                >
                                    Annuler
                                </button>
                                <button
                                    type="submit"
                                    className="btn flex-fill py-2"
                                    style={{
                                        background: 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 100%)',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '0.5rem',
                                        fontWeight: '600',
                                        transition: 'all 0.2s'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.target.style.background = 'linear-gradient(135deg, #1e40af 0%, #2563eb 100%)';
                                        e.target.style.transform = 'translateY(-1px)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.style.background = 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 100%)';
                                        e.target.style.transform = 'translateY(0)';
                                    }}
                                >
                                    Confirmer la commande ({cart.totalPanier?.toFixed(2)} DH)
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Cart;
