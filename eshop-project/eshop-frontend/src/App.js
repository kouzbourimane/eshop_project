import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { ShoppingBag, Package, Truck, Shield, ChevronRight, Home, Users } from 'lucide-react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import Login from './pages/Login';
import Register from './pages/Register';
import Products from './pages/Products';
import RecommendedProducts from './pages/RecommendedProducts';
import Cart from './pages/Cart';
import AdminPanel from './pages/AdminPanel';
import PrivateRoute from './components/PrivateRoute';
import adminService from './services/adminService';

function HomePage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await adminService.getAllCategories();
        // Take the top 4 or whatever fits the bento grid
        setCategories(data);
      } catch (err) {
        console.error("Failed to fetch categories", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  // Utility to get image for category based on name
  const getCategoryImage = (name, index) => {
    const n = name?.toLowerCase() || '';
    if (n.includes('électronique') || n.includes('tech'))
      return "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800";
    if (n.includes('vêtement') || n.includes('mode') || n.includes('fashion'))
      return "https://images.unsplash.com/photo-1445205170230-053b83016050?w=600";
    if (n.includes('livre') || n.includes('book'))
      return "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=800";
    if (n.includes('maison') || n.includes('home') || n.includes('déco'))
      return "https://images.unsplash.com/photo-1503602642458-232111445657?w=600";

    // Fallback based on index if no keyword matches
    const fallbacks = [
      "https://images.unsplash.com/photo-1542491595-62e924f7c8ec?w=800",
      "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800",
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800"
    ];
    return fallbacks[index % fallbacks.length];
  };

  return (
    <div className="min-vh-100 bg-white d-flex flex-column font-inter">
      {/* Top Banner */}
      <div className="bg-dark py-2 text-center text-white small fw-light letter-spacing-wide">
        📦 Livraison gratuite sur toutes les commandes de plus de 100€
      </div>

      {/* Modern Minimalist Navbar */}
      <nav className="bg-white sticky-top py-4 border-bottom border-light animate-fade-in">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center">
            {/* Logo */}
            <div className="d-flex align-items-center">
              <div className="bg-primary p-2 rounded-3 me-3">
                <ShoppingBag className="text-white" size={24} strokeWidth={2} />
              </div>
              <span className="text-dark fs-3 fw-bold letter-spacing-wide">E-SHOP<span className="text-primary">.</span></span>
            </div>

            {/* Nav Links */}
            <div className="d-none d-lg-flex gap-5 text-dark fw-medium small text-uppercase op-70">
              <a href="#" className="text-decoration-none text-dark hover-primary transition-base">Accueil</a>
              <a href="#categories" className="text-decoration-none text-dark hover-primary transition-base">Catégories</a>
              <a href="#about" className="text-decoration-none text-dark hover-primary transition-base">À Propos</a>
            </div>

            {/* Auth Buttons */}
            <div className="d-flex gap-3 align-items-center">
              <a href="/login" className="text-decoration-none text-dark fw-semibold small px-3">Connexion</a>
              <a href="/register" className="btn btn-primary rounded-pill px-4 py-2 fw-bold shadow-sm hover-lift">
                Rejoindre
              </a>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow-1">
        {/* Clean Hero Section */}
        <section className="py-5 mt-4">
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-6 animate-slide-up">
                <h6 className="text-primary fw-bold text-uppercase letter-spacing-wide mb-3">Premium Lifestyle</h6>
                <h1 className="display-2 fw-extrabold text-dark mb-4 ls-tight">
                  La pureté du <br />
                  <span className="text-primary">Design Moderne.</span>
                </h1>
                <p className="fs-5 text-muted mb-5 fw-light lh-lg">
                  Explorez une collection de produits sélectionnés pour leur esthétique
                  et leur fonctionnalité. Une expérience d'achat épurée, centrée sur l'essentiel.
                </p>
                <div className="d-flex gap-3 text-center">
                  <a href="/login" className="btn btn-dark btn-lg rounded-pill px-5 py-3 fw-bold hover-lift shadow-lg">
                    Découvrir la collection
                  </a>
                </div>
              </div>

              {/* Logo Identity Hero Visual */}
              <div className="col-lg-6 animate-entry delay-200">
                <div className="position-relative d-flex justify-content-center align-items-center">
                  <div className="logo-hero-container">
                    <div className="logo-hero-blob"></div>
                    <div className="logo-hero-card">
                      <ShoppingBag size={120} className="text-primary mb-4" strokeWidth={1} />
                      <div className="display-4 fw-black text-dark mb-0">E-SHOP<span className="text-primary">.</span></div>
                      <div className="text-muted small ls-wide text-uppercase mt-2">L'excellence au quotidien</div>
                    </div>
                  </div>

                  {/* Floating Minimal Tag */}
                  <div className="position-absolute bottom-0 start-0 bg-white p-4 rounded-4 shadow-xl border border-light animate-float d-none d-xl-block" style={{ transform: 'translateX(-20%)' }}>
                    <div className="d-flex align-items-center gap-3">
                      <div className="bg-success bg-opacity-10 p-2 rounded-circle">
                        <Package className="text-success" size={24} />
                      </div>
                      <div>
                        <div className="fw-bold text-dark">Qualité Certifiée</div>
                        <div className="small text-muted">100% Produits Authentiques</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bento Grid Categories */}
        <section id="categories" className="py-5 bg-light bg-opacity-50 mt-5">
          <div className="container py-5">
            <div className="text-center mb-5 animate-fade-in">
              <h2 className="display-4 fw-bold text-dark mb-3">Explorez nos Univers</h2>
              <p className="text-muted fs-5 fw-light mx-auto" style={{ maxWidth: '600px' }}>
                {loading ? "Chargement des univers..." : "Découvrez les meilleures catégories sélectionnées pour vous."}
              </p>
            </div>

            <div className="bento-grid">
              {!loading && categories.map((cat, idx) => {
                const isLarge = idx === 0;
                const isMedium = idx === 1;
                return (
                  <div key={cat.id || idx} className={`bento-item ${isLarge ? 'bento-large' : isMedium ? 'bento-medium' : 'bento-small'} animate-entry delay-${(idx + 1) * 100}`}>
                    <div className="bento-content">
                      <img src={getCategoryImage(cat.nom, idx)} alt={cat.nom} />
                      <div className="bento-overlay">
                        {isLarge && <div className="badge bg-white text-dark rounded-pill px-3 py-2 mb-2">Populaire</div>}
                        <h3 className="text-white">{cat.nom}</h3>
                        <a href="/login" className="text-white small text-decoration-none mt-2 d-inline-block hover-underline">
                          Voir la collection <ChevronRight size={14} />
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}

              {!loading && categories.length === 0 && (
                <div className="col-12 text-center py-5">
                  <p className="text-muted">Aucune catégorie trouvée.</p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Minimal Features Bar / About anchor */}
        <section id="about" className="py-5 border-top border-bottom border-light">
          <div className="container">
            <div className="row g-4 text-center">
              {[
                { icon: <Shield className="text-primary" />, title: "Sécurisé", text: "Protection de vos données" },
                { icon: <Truck className="text-primary" />, title: "Rapide", text: "Livraison le jour même" },
                { icon: <Package className="text-primary" />, title: "Premium", text: "Articles de haute qualité" },
                { icon: <Users className="text-primary" />, title: "Service", text: "Support 24/7 client" }
              ].map((f, i) => (
                <div key={i} className="col-6 col-md-3">
                  <div className="d-flex flex-column align-items-center">
                    <div className="bg-light p-3 rounded-circle mb-3">{f.icon}</div>
                    <div className="fw-bold text-dark">{f.title}</div>
                    <div className="small text-muted">{f.text}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Clean Modern Footer */}
      <footer className="bg-white py-5 mt-5">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-4">
              <div className="d-flex align-items-center mb-4">
                <div className="bg-primary p-2 rounded-2 me-3">
                  <ShoppingBag className="text-white" size={20} />
                </div>
                <span className="fs-4 fw-bold text-dark">E-SHOP<span className="text-primary">.</span></span>
              </div>
              <p className="text-muted small lh-lg">
                La destination ultime pour le design moderne et la qualité premium.
                Nous redéfinissons votre façon de consommer le luxe au quotidien.
              </p>
            </div>
            <div className="col-6 col-lg-2 ms-lg-auto">
              <h6 className="text-dark fw-bold mb-4">Navigation</h6>
              <ul className="list-unstyled small text-muted lh-lg">
                <li><a href="#" className="text-decoration-none text-muted hover-primary transition-base">Accueil</a></li>
                <li><a href="#categories" className="text-decoration-none text-muted hover-primary transition-base">Catégories</a></li>
                <li><a href="#about" className="text-decoration-none text-muted hover-primary transition-base">À Propos</a></li>
              </ul>
            </div>
          </div>
          <div className="border-top border-light mt-5 pt-4 d-flex justify-content-between align-items-center flex-wrap gap-3">
            <p className="text-muted small mb-0">© 2024 E-Shop Incorporation. Tous droits réservés.</p>
            <div className="d-flex gap-4 small text-muted">
              <a href="#" className="text-decoration-none text-muted hover-primary transition-base">Confidentialité</a>
              <a href="#" className="text-decoration-none text-muted hover-primary transition-base">Termes</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Modern Clean Styles */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
          .font-inter { font-family: 'Inter', sans-serif !important; }
          .fw-black { font-weight: 900; }
          .ls-tight { letter-spacing: -0.02em; }
          .ls-wide { letter-spacing: 0.1em; }
          .op-70 { opacity: 0.7; }
          .hover-primary:hover { color: #1e3a8a !important; cursor: pointer; }
          .transition-all-500 { transition: all 0.5s ease; }
          .scale-on-hover:hover { transform: scale(1.02); }
          .shadow-2xl { box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15); }
          
          /* Logo Hero Styles */
          .logo-hero-container {
            position: relative;
            padding: 60px;
            display: flex;
            justify-content: center;
            align-items: center;
            width: 100%;
            height: 500px;
          }
          .logo-hero-blob {
            position: absolute;
            width: 400px;
            height: 400px;
            background: radial-gradient(circle, rgba(30, 58, 138, 0.1) 0%, transparent 70%);
            border-radius: 50%;
            animation: pulse-slow 8s infinite alternate;
          }
          .logo-hero-card {
            position: relative;
            background: white;
            padding: 50px 70px;
            border-radius: 40px;
            box-shadow: 0 40px 80px -20px rgba(0,0,0,0.1);
            text-align: center;
            border: 1px solid rgba(0,0,0,0.03);
            z-index: 2;
            transition: transform 0.5s ease;
          }
          .logo-hero-card:hover {
            transform: translateY(-10px) rotate(-1deg);
          }

          @keyframes pulse-slow {
            0% { transform: scale(1) translate(0, 0); opacity: 0.5; }
            100% { transform: scale(1.2) translate(10px, 10px); opacity: 0.8; }
          }
          
          /* Bento Grid Magic */
          .bento-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            grid-auto-rows: 300px;
            gap: 24px;
          }
          .bento-item {
            position: relative;
            border-radius: 28px;
            overflow: hidden;
            background: #f8f9fa;
          }
          .bento-large { grid-column: span 2; grid-row: span 2; }
          .bento-medium { grid-column: span 2; grid-row: span 1; }
          .bento-small { grid-column: span 1; grid-row: span 1; }
          
          .bento-content { width: 100%; height: 100%; position: relative; }
          .bento-content img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1); }
          .bento-item:hover .bento-content img { transform: scale(1.1); }
          
          .bento-overlay {
            position: absolute;
            bottom: 0; left: 0; right: 0;
            padding: 32px;
            background: linear-gradient(to top, rgba(0,0,0,0.7), transparent);
            transition: all 0.3s ease;
          }
          .hover-underline:hover { text-decoration: underline !important; }

          @media (max-width: 992px) {
            .bento-grid { grid-template-columns: repeat(2, 1fr); }
            .bento-large { grid-column: span 2; }
          }
          @media (max-width: 576px) {
            .bento-grid { grid-template-columns: 1fr; grid-auto-rows: 250px; }
            .bento-large, .bento-medium, .bento-small { grid-column: span 1; }
          }
        `}
      </style>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/Products"
        element={
          <PrivateRoute>
            <Products />
          </PrivateRoute>
        }
      />
      <Route
        path="/products/recommended"
        element={
          <PrivateRoute>
            <RecommendedProducts />
          </PrivateRoute>
        }
      />
      <Route
        path="/cart"
        element={
          <PrivateRoute>
            <Cart />
          </PrivateRoute>
        }
      />
      <Route path="/admin/*" element={<AdminPanel />} />
    </Routes>
  );
}

export default App;