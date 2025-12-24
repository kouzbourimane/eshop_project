import React, { useState } from 'react';
import { ShoppingBag, Mail, Lock, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import '../App.css';
import api from '../services/api';

function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await api.post('/auth/login', formData);
      const { token, email, role, idUtilisateur } = response.data;

      localStorage.setItem('token', token);
      localStorage.setItem('email', email);
      localStorage.setItem('role', role);
      localStorage.setItem('idUtilisateur', idUtilisateur);

      navigate('/products');
    } catch (error) {
      console.error('Erreur de connexion:', error.response?.data || error.message);
      alert('Email ou mot de passe incorrect !');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-vh-100 bg-light d-flex align-items-center justify-content-center font-inter p-3">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-5 col-lg-4">

            {/* Branding Top */}
            <div className="text-center mb-4 animate-fade-in">
              <div
                className="d-inline-flex align-items-center mb-2 cursor-pointer hover-lift"
                onClick={() => navigate('/')}
              >
                <div className="bg-primary p-2 rounded-3 me-2">
                  <ShoppingBag className="text-white" size={24} strokeWidth={2} />
                </div>
                <span className="text-dark fs-3 fw-bold letter-spacing-wide">E-SHOP<span className="text-primary">.</span></span>
              </div>
            </div>

            {/* Auth Card */}
            <div className="bg-white p-5 rounded-5 shadow-2xl animate-slide-up border border-light">
              <div className="mb-5 text-center">
                <h2 className="display-6 fw-extrabold text-dark mb-2 ls-tight">Bonjour.</h2>
                <p className="text-muted fw-light">Heureux de vous revoir ! Connectez-vous à votre espace.</p>
              </div>

              <form onSubmit={handleSubmit}>
                {/* Email */}
                <div className="mb-4">
                  <label htmlFor="email" className="form-label small fw-bold text-dark text-uppercase ls-wide op-70 mb-2">
                    E-mail
                  </label>
                  <div className="position-relative">
                    <Mail className="position-absolute text-muted" size={20} style={{ top: '14px', left: '16px' }} />
                    <input
                      type="email"
                      className="form-control ps-5 py-3 rounded-4 border-light bg-light bg-opacity-50 focus-primary transition-base"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="votre@email.com"
                      required
                    />
                  </div>
                </div>

                {/* Password */}
                <div className="mb-5">
                  <div className="d-flex justify-content-between">
                    <label htmlFor="password" className="form-label small fw-bold text-dark text-uppercase ls-wide op-70 mb-2">
                      Mot de passe
                    </label>
                    <a href="#" className="small text-muted text-decoration-none hover-primary">Oublié ?</a>
                  </div>
                  <div className="position-relative">
                    <Lock className="position-absolute text-muted" size={20} style={{ top: '14px', left: '16px' }} />
                    <input
                      type="password"
                      className="form-control ps-5 py-3 rounded-4 border-light bg-light bg-opacity-50 focus-primary transition-base"
                      id="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="••••••••"
                      required
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary w-100 py-3 rounded-4 fw-black text-uppercase ls-wide shadow-primary hover-lift mb-4 d-flex align-items-center justify-content-center"
                >
                  {loading ? (
                    <div className="spinner-border spinner-border-sm me-2" role="status"></div>
                  ) : 'Se connecter'}
                </button>

                {/* Register Link */}
                <div className="text-center">
                  <p className="text-muted small mb-0">
                    Nouveau chez nous ?{' '}
                    <button
                      type="button"
                      onClick={() => navigate('/register')}
                      className="btn btn-link p-0 text-primary text-decoration-none fw-bold"
                    >
                      Créer un compte
                    </button>
                  </p>
                </div>
              </form>
            </div>

            {/* Back to Home Link */}
            <div className="text-center mt-4 animate-fade-in delay-200">
              <button
                onClick={() => navigate('/')}
                className="btn btn-link text-muted text-decoration-none small d-inline-flex align-items-center gap-2 hover-primary transition-base"
              >
                <ArrowLeft size={16} /> Retour à l'accueil
              </button>
            </div>

          </div>
        </div>
      </div>

      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
          .font-inter { font-family: 'Inter', sans-serif !important; }
          .ls-tight { letter-spacing: -0.02em; }
          .ls-wide { letter-spacing: 0.1em; }
          .op-70 { opacity: 0.7; }
          .fw-black { font-weight: 900; }
          .shadow-2xl { box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.12); }
          .shadow-primary { box-shadow: 0 10px 15px -3px rgba(30, 58, 138, 0.3); }
          .focus-primary:focus { border-color: #1e3a8a; box-shadow: 0 0 0 4px rgba(30, 58, 138, 0.1); outline: none; }
          .hover-primary:hover { color: #1e3a8a !important; }
          .transition-base { transition: all 0.3s ease; }
          .hover-lift:hover { transform: translateY(-2px); }
        `}
      </style>
    </div>
  );
}

export default Login;