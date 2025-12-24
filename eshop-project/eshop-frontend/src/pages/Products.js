import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingBag, Search, ShoppingCart, Settings, Star, Filter, CheckCircle } from 'lucide-react';
import '../App.css';
import api from '../services/api';

function Products() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 10000 });
  const [userRole, setUserRole] = useState('');
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState({}); // Map of productId -> quantity

  useEffect(() => {
    const role = localStorage.getItem('role');
    setUserRole(role);
  }, []);

  useEffect(() => {
    if (localStorage.getItem('token')) {
      fetchCart();
    }
  }, []);

  // Initial load
  useEffect(() => {
    fetchCategories();
    fetchProducts();
  }, []);

  // Search Logic with Debounce
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (searchTerm) {
        searchProducts(searchTerm);
      } else {
        fetchProducts(selectedCategory);
      }
    }, 500); // 500ms delay

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm, selectedCategory, priceRange]);

  const searchProducts = async (term) => {
    try {
      const response = await api.get(`/api/produits/search?q=${term}`);
      // Apply price filter to search results
      if (Array.isArray(response.data)) {
        const filtered = response.data.filter(p =>
          p.prix >= priceRange.min && p.prix <= priceRange.max
        );
        setProducts(filtered);
      } else {
        setProducts([]);
      }
    } catch (error) {
      console.log("Erreur recherche", error);
      setProducts([]);
    }
  };

  const fetchCart = async () => {
    try {
      const response = await api.get('/api/panier');
      const items = response.data.items || [];
      const cartMap = {};
      items.forEach(item => {
        // Handle nested product object safely
        const prodId = item.produit ? item.produit.id : null;
        if (prodId) {
          cartMap[prodId] = item.quantite;
        }
      });
      setCartItems(cartMap);
    } catch (error) {
      console.log("Erreur chargement panier", error);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await api.get("/api/produits");
      const produits = response.data;

      const categoriesUniques = [...new Set(produits.map(p => p.categorie?.nom).filter(Boolean))];

      const categoriesFormatees = [
        { id: 'all', name: 'Tous les produits' },
        ...categoriesUniques.map((nom) => ({
          id: nom,
          name: nom
        }))
      ];

      setCategories(categoriesFormatees);
    } catch (error) {
      console.log("Erreur catégorie", error);
    }
  };

  const fetchProducts = async (category = "all") => {
    try {
      const response = await api.get(
        category === "all"
          ? "/api/produits"
          : `/api/produits/categorie/${category}`
      );

      // Filter by price range client-side to preserve category context
      if (Array.isArray(response.data)) {
        const filtered = response.data.filter(p =>
          p.prix >= priceRange.min && p.prix <= priceRange.max
        );
        setProducts(filtered);
      } else {
        setProducts([]);
      }
    } catch (error) {
      console.log("Erreur produits", error);
    }
  };

  const [adding, setAdding] = useState({});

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
      // Refresh cart to update accurate stock count
      await fetchCart();

      // Feedback visual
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

            <div className="flex-grow-1 mx-5">
              <div className="position-relative">
                <Search className="position-absolute" size={20} style={{ top: '12px', left: '12px', color: '#1e3a8a' }} />
                <input
                  type="text"
                  className="form-control-light ps-5 py-2 w-100"
                  placeholder="Rechercher des produits..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <div className="d-flex gap-3 align-items-center">
              <button
                onClick={() => navigate('/cart')}
                className="btn d-flex align-items-center position-relative px-4 py-2 fw-semibold"
                style={{
                  background: 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 100%)',
                  color: 'white',
                  borderRadius: '0.5rem',
                  border: 'none',
                  transition: 'all 0.2s',
                  boxShadow: '0 4px 6px rgba(30, 58, 138, 0.3)'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'linear-gradient(135deg, #1e40af 0%, #2563eb 100%)';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 100%)';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                <ShoppingCart size={20} className="me-2" />
                Panier
                {Object.values(cartItems).reduce((a, b) => a + b, 0) > 0 && (
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill" style={{ backgroundColor: '#ef4444', fontWeight: 'bold' }}>
                    {Object.values(cartItems).reduce((a, b) => a + b, 0)}
                  </span>
                )}
              </button>
              <button
                onClick={handleLogout}
                className="btn px-4 py-2 fw-semibold"
                style={{
                  backgroundColor: 'transparent',
                  color: '#1e3a8a',
                  border: '2px solid #1e3a8a',
                  borderRadius: '0.5rem',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(30, 58, 138, 0.05)';
                  e.currentTarget.style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                Déconnexion
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="container-fluid py-4">
        <div className="row">
          {/* Sidebar */}
          <div className="col-md-3">
            <div className="bg-white p-4 rounded-3 shadow-sm" style={{ border: '1px solid #F3F4F6' }}>
              <h5 className="fw-semibold mb-4 d-flex align-items-center" style={{ color: '#1F2937' }}>
                <Filter size={20} className="me-2" style={{ color: '#4F46E5' }} />
                Filtres
              </h5>

              <div className="mb-4">
                <button
                  onClick={() => navigate('/products/recommended')}
                  className="btn w-100 d-flex align-items-center justify-content-center mb-3 fw-semibold"
                  style={{
                    background: 'linear-gradient(135deg, #f97316 0%, #fb923c 100%)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '0.5rem',
                    transition: 'all 0.2s',
                    boxShadow: '0 4px 6px rgba(249, 115, 22, 0.4)'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = 'linear-gradient(135deg, #ea580c 0%, #f97316 100%)';
                    e.target.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'linear-gradient(135deg, #f97316 0%, #fb923c 100%)';
                    e.target.style.transform = 'translateY(0)';
                  }}
                >
                  <Star size={18} className="me-2" fill="white" stroke="white" />
                  Recommandé
                </button>
              </div>

              {userRole === 'ADMIN' && (
                <div className="mb-4 pb-4 border-bottom">
                  <button
                    onClick={() => navigate('/admin/dashboard')}
                    className="btn w-100 d-flex align-items-center justify-content-center fw-semibold"
                    style={{
                      background: 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 100%)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '0.5rem',
                      transition: 'all 0.2s',
                      boxShadow: '0 4px 6px rgba(30, 58, 138, 0.3)'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = 'linear-gradient(135deg, #1e40af 0%, #2563eb 100%)';
                      e.target.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 100%)';
                      e.target.style.transform = 'translateY(0)';
                    }}
                  >
                    <Settings size={18} className="me-2" />
                    Gestion
                  </button>
                </div>
              )}

              <div className="mb-4">
                <h6 className="fw-semibold mb-3" style={{ color: '#1F2937' }}>Catégories</h6>
                <div className="d-flex flex-column gap-2">
                  {categories.map(category => (
                    <button
                      key={category.id}
                      onClick={() => {
                        setSelectedCategory(category.id);
                        fetchProducts(category.id);
                      }}
                      className="btn text-start fw-semibold"
                      style={{
                        background: selectedCategory === category.id
                          ? 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 100%)'
                          : 'white',
                        color: selectedCategory === category.id ? 'white' : '#6B7280',
                        border: selectedCategory === category.id ? 'none' : '1px solid #E5E7EB',
                        borderRadius: '0.5rem',
                        transition: 'all 0.2s',
                        boxShadow: selectedCategory === category.id ? '0 4px 6px rgba(30, 58, 138, 0.3)' : 'none'
                      }}
                      onMouseEnter={(e) => {
                        if (selectedCategory !== category.id) {
                          e.target.style.backgroundColor = '#F3F4F6';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (selectedCategory !== category.id) {
                          e.target.style.backgroundColor = 'white';
                        }
                      }}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <h6 className="fw-bold mb-3 d-flex justify-content-between align-items-center" style={{ color: '#1F2937' }}>
                  <span>Plage de Prix</span>
                  <Filter size={14} className="text-primary" />
                </h6>

                <div className="d-flex justify-content-between gap-2 mb-3">
                  <div className="p-2 bg-light rounded-3 border flex-grow-1 text-center">
                    <div className="small text-muted mb-1 ls-wide text-uppercase" style={{ fontSize: '0.65rem', fontWeight: 800 }}>Min</div>
                    <div className="fw-bold text-dark">{priceRange.min} DH</div>
                  </div>
                  <div className="p-2 bg-light rounded-3 border flex-grow-1 text-center">
                    <div className="small text-muted mb-1 ls-wide text-uppercase" style={{ fontSize: '0.65rem', fontWeight: 800 }}>Max</div>
                    <div className="fw-bold text-dark">{priceRange.max} DH</div>
                  </div>
                </div>

                <div className="price-slider-wrapper">
                  <div className="price-slider-track"></div>
                  <div
                    className="price-slider-range"
                    style={{
                      left: `${(priceRange.min / 10000) * 100}%`,
                      width: `${((priceRange.max - priceRange.min) / 10000) * 100}%`
                    }}
                  ></div>

                  <input
                    type="range"
                    min="0"
                    max="10000"
                    step="100"
                    value={priceRange.min}
                    onChange={(e) => {
                      const value = Math.min(Number(e.target.value), priceRange.max - 100);
                      setPriceRange({ ...priceRange, min: value });
                    }}
                    className="price-slider-input"
                  />
                  <input
                    type="range"
                    min="0"
                    max="10000"
                    step="100"
                    value={priceRange.max}
                    onChange={(e) => {
                      const value = Math.max(Number(e.target.value), priceRange.min + 100);
                      setPriceRange({ ...priceRange, max: value });
                    }}
                    className="price-slider-input"
                  />
                </div>

                <button
                  onClick={() => {
                    setPriceRange({ min: 0, max: 10000 });
                    setSearchTerm('');
                    setSelectedCategory('all');
                    fetchProducts('all');
                  }}
                  className="btn btn-outline-primary w-100 small mt-4 fw-bold py-2 rounded-3 transition-base"
                >
                  Réinitialiser
                </button>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="col-md-9">
            <div className="bg-white p-4 shadow-sm">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h4 className="fw-light mb-0">
                  {selectedCategory === 'all' ? 'Tous les produits' : categories.find(c => c.id === selectedCategory)?.name}
                </h4>
                <span className="text-muted small">
                  {products.length} produit(s)
                </span>
              </div>

              <div className="row g-4">
                {products.length === 0 ? (
                  <div className="col-12 text-center py-5">
                    <ShoppingBag size={64} className="text-muted mb-3" />
                    <p className="text-muted">Aucun produit trouvé.</p>
                  </div>
                ) : (
                  products.map((produit) => {
                    const quantityInCart = cartItems[produit.id] || 0;
                    const availableStock = (produit.quantiteStock || 0) - quantityInCart;
                    const isOutOfStock = availableStock <= 0;

                    return (
                      <div className="col-lg-3 col-md-4 col-sm-6" key={produit.id}>
                        <div className="card-premium h-100 d-flex flex-column animate-entry" style={{ animationDelay: '100ms' }}>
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

                            {/* Stock Badge */}
                            <div className="position-absolute top-0 end-0 m-3">
                              {isOutOfStock ? (
                                <span className="badge bg-danger rounded-pill px-3 shadow-sm">Épuisé</span>
                              ) : availableStock < 5 ? (
                                <span className="badge bg-warning text-dark rounded-pill px-3 shadow-sm">Vite! {availableStock} restants</span>
                              ) : null}
                            </div>
                          </div>

                          <div className="p-4 d-flex flex-column flex-grow-1">
                            <div className="text-muted small text-uppercase mb-2 letter-spacing-wide" style={{ fontSize: '0.75rem' }}>
                              {produit.categorie?.nom || 'Collection'}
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
                                  background: isOutOfStock
                                    ? '#6c757d'
                                    : adding[produit.id]
                                      ? 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
                                      : 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 100%)',
                                  color: 'white',
                                  border: 'none',
                                  boxShadow: adding[produit.id]
                                    ? '0 4px 12px rgba(67, 233, 123, 0.4)'
                                    : '0 4px 12px rgba(30, 58, 138, 0.4)'
                                }}
                                disabled={isOutOfStock}
                                onClick={() => handleAddToCart(produit)}
                                title={isOutOfStock ? 'Rupture' : 'Ajouter au panier'}
                                onMouseEnter={(e) => {
                                  if (!adding[produit.id] && !isOutOfStock) {
                                    e.target.style.background = 'linear-gradient(135deg, #1e40af 0%, #2563eb 100%)';
                                    e.target.style.transform = 'scale(1.1)';
                                  }
                                }}
                                onMouseLeave={(e) => {
                                  if (!adding[produit.id] && !isOutOfStock) {
                                    e.target.style.background = 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 100%)';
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
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Products;