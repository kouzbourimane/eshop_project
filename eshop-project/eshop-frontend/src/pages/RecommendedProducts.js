import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingBag, Search, ShoppingCart, ArrowLeft, Star, CheckCircle } from 'lucide-react';
import '../App.css';
import api from '../services/api';

function RecommendedProducts() {
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [cartItems, setCartItems] = useState({});
    const [adding, setAdding] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchRecommendedProducts();
        if (localStorage.getItem('token')) {
            fetchCart();
        }
    }, []);

    const fetchRecommendedProducts = async () => {
        try {
            const response = await api.get('/api/recommandations/top-produits');
            // Map DTO to expected format
            const mappedProducts = response.data.map(p => ({
                id: p.produitId,
                nom: p.nom,
                prix: p.prix,
                imageUrl: p.imageUrl,
                description: `Vendu ${p.quantiteVendue} fois ! produit très populaire.`,
                quantiteStock: 100, // Dummy stock for top products
                categorie: { nom: 'Top Ventes' }
            }));
            setProducts(mappedProducts);
        } catch (error) {
            console.log("Erreur recommendations", error);
        } finally {
            setLoading(false);
        }
    };

    const fetchCart = async () => {
        try {
            const response = await api.get('/api/panier');
            const items = response.data.items || [];
            const cartMap = {};
            items.forEach(item => {
                const prodId = item.produit ? item.produit.id : null;
                if (prodId) {
                    cartMap[prodId] = item.quantite;
                }
            });
            setCartItems(cartMap);
        } catch (error) {
            console.log("Erreur panier", error);
        }
    };

    const handleAddToCart = async (product) => {
        if (!localStorage.getItem('token')) {
            navigate('/login');
            return;
        }

        setAdding(prev => ({ ...prev, [product.id]: true }));

        try {
            await api.post('/api/panier/add', {
                produitId: product.id,
                quantite: 1
            });
            await fetchCart();
            setTimeout(() => {
                setAdding(prev => ({ ...prev, [product.id]: false }));
            }, 1000);
        } catch (error) {
            console.error("Erreur ajout panier", error);
            alert("Erreur lors de l'ajout au panier");
            setAdding(prev => ({ ...prev, [product.id]: false }));
        }
    };

    const handleLogout = () => {
        localStorage.clear();
        navigate('/login');
    };

    return (
        <div className="min-vh-100 bg-light">
            {/* Navbar */}
            <nav className="bg-white border-bottom py-3 sticky-top shadow-sm">
                <div className="container-fluid">
                    <div className="d-flex justify-content-between align-items-center">
                        <div className="d-flex align-items-center">
                            <ShoppingBag className="me-2" size={28} strokeWidth={2} style={{ color: '#4F46E5' }} />
                            <span className="fs-3 fw-bold text-uppercase letter-spacing-wide" style={{ color: '#1F2937' }}>E-SHOP</span>
                        </div>

                        <div className="d-flex gap-3 align-items-center">
                            <button
                                onClick={() => navigate('/cart')}
                                className="btn d-flex align-items-center position-relative px-4 py-2 fw-semibold"
                                style={{
                                    backgroundColor: '#4F46E5',
                                    color: 'white',
                                    borderRadius: '0.5rem',
                                    border: 'none',
                                    transition: 'all 0.2s'
                                }}
                                onMouseEnter={(e) => e.target.style.backgroundColor = '#4338CA'}
                                onMouseLeave={(e) => e.target.style.backgroundColor = '#4F46E5'}
                            >
                                <ShoppingCart size={20} className="me-2" />
                                Panier
                                {Object.values(cartItems).reduce((a, b) => a + b, 0) > 0 && (
                                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill" style={{ backgroundColor: '#10B981' }}>
                                        {Object.values(cartItems).reduce((a, b) => a + b, 0)}
                                    </span>
                                )}
                            </button>
                            <button
                                onClick={handleLogout}
                                className="btn px-4 py-2 fw-semibold"
                                style={{
                                    backgroundColor: 'white',
                                    color: '#4F46E5',
                                    border: '2px solid #4F46E5',
                                    borderRadius: '0.5rem',
                                    transition: 'all 0.2s'
                                }}
                                onMouseEnter={(e) => {
                                    e.target.style.backgroundColor = '#4F46E5';
                                    e.target.style.color = 'white';
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.backgroundColor = 'white';
                                    e.target.style.color = '#4F46E5';
                                }}
                            >
                                Déconnexion
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            <div className="container py-4">
                <div className="d-flex align-items-center mb-4">
                    <button
                        onClick={() => navigate('/products')}
                        className="btn p-0 me-3"
                        style={{
                            backgroundColor: 'transparent',
                            border: 'none',
                            color: '#4F46E5',
                            transition: 'all 0.2s'
                        }}
                        onMouseEnter={(e) => e.target.style.color = '#4338CA'}
                        onMouseLeave={(e) => e.target.style.color = '#4F46E5'}
                    >
                        <ArrowLeft size={24} />
                    </button>
                    <h2 className="fw-bold m-0 d-flex align-items-center" style={{ color: '#1F2937' }}>
                        <Star className="me-2" fill="#F59E0B" stroke="#F59E0B" />
                        Nos Recommandations
                    </h2>
                </div>

                {loading ? (
                    <div className="text-center py-5">
                        <div className="spinner-border text-primary" role="status">
                            <span className="visually-hidden">Chargement...</span>
                        </div>
                    </div>
                ) : (
                    <div className="row g-4">
                        {products.map((produit) => (
                            <div className="col-lg-3 col-md-4 col-sm-6" key={produit.id}>
                                <div className="card-premium h-100 d-flex flex-column animate-entry">
                                    <div className="product-image-container bg-light m-3 position-relative" style={{ height: '240px' }}>
                                        {produit.imageUrl ? (
                                            <img
                                                src={`http://localhost:8082/images/${produit.imageUrl}`}
                                                className="w-100 h-100"
                                                alt={produit.nom}
                                                style={{ objectFit: 'contain', padding: '15px' }}
                                                onError={(e) => {
                                                    e.target.style.display = 'none';
                                                    e.target.parentElement.innerHTML = '<div class="h-100 d-flex align-items-center justify-content-center text-muted"><ShoppingBag size={48} opacity={0.2}/></div>';
                                                }}
                                            />
                                        ) : (
                                            <div className="h-100 d-flex align-items-center justify-content-center text-muted">
                                                <ShoppingBag size={48} className="text-muted opacity-25" />
                                            </div>
                                        )}
                                        <div className="position-absolute top-0 start-0 m-3">
                                            <span className="badge rounded-pill px-3 py-2 fw-semibold shadow-sm" style={{ backgroundColor: '#F59E0B', color: 'white' }}>
                                                <Star size={14} className="me-1" fill="white" stroke="white" style={{ display: 'inline', verticalAlign: 'middle' }} />
                                                Top Vente
                                            </span>
                                        </div>
                                    </div>

                                    <div className="p-4 d-flex flex-column flex-grow-1">
                                        <div className="text-muted small text-uppercase mb-2 letter-spacing-wide">
                                            {produit.categorie?.nom}
                                        </div>
                                        <h6 className="fw-bold mb-2 text-dark font-serif" style={{ fontSize: '1.1rem' }}>
                                            {produit.nom}
                                        </h6>
                                        <p className="text-muted small mb-4 flex-grow-1 line-clamp-2">
                                            {produit.description}
                                        </p>
                                        <div className="mt-auto d-flex align-items-center justify-content-between">
                                            <span className="fw-bold fs-5 text-dark">{produit.prix} <span className="fs-6 text-muted fw-normal">DH</span></span>
                                            <button
                                                className="btn rounded-circle d-flex align-items-center justify-content-center shadow-sm"
                                                style={{
                                                    width: '45px',
                                                    height: '45px',
                                                    transition: 'all 0.3s ease',
                                                    backgroundColor: adding[produit.id] ? '#10B981' : '#4F46E5',
                                                    color: 'white',
                                                    border: 'none'
                                                }}
                                                onClick={() => handleAddToCart(produit)}
                                                onMouseEnter={(e) => {
                                                    if (!adding[produit.id]) {
                                                        e.target.style.backgroundColor = '#4338CA';
                                                        e.target.style.transform = 'scale(1.1)';
                                                    }
                                                }}
                                                onMouseLeave={(e) => {
                                                    if (!adding[produit.id]) {
                                                        e.target.style.backgroundColor = '#4F46E5';
                                                        e.target.style.transform = 'scale(1)';
                                                    }
                                                }}
                                            >
                                                {adding[produit.id] ? <CheckCircle size={20} /> : <ShoppingCart size={20} />}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default RecommendedProducts;
