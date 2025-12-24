import axios from 'axios';

const API_BASE_URL = 'http://localhost:8082/api';

// Get auth token from localStorage
const getAuthToken = () => {
    return localStorage.getItem('token');
};

// Create axios instance with auth header
const createAuthHeaders = () => {
    const token = getAuthToken();
    return token ? { Authorization: `Bearer ${token}` } : {};
};

const adminService = {
    // ============================================================================
    // DASHBOARD
    // ============================================================================
    getDashboardStats: async () => {
        const response = await axios.get(`${API_BASE_URL}/admin/dashboard`, {
            headers: createAuthHeaders()
        });
        return response.data;
    },

    // ============================================================================
    // CATEGORIES
    // ============================================================================
    getAllCategories: async () => {
        const response = await axios.get(`${API_BASE_URL}/categories`);
        return response.data;
    },

    createCategorie: async (categorieData) => {
        const response = await axios.post(`${API_BASE_URL}/categories`, categorieData, {
            headers: createAuthHeaders()
        });
        return response.data;
    },

    updateCategorie: async (id, categorieData) => {
        const response = await axios.put(`${API_BASE_URL}/categories/${id}`, categorieData, {
            headers: createAuthHeaders()
        });
        return response.data;
    },

    deleteCategorie: async (id) => {
        const response = await axios.delete(`${API_BASE_URL}/categories/${id}`, {
            headers: createAuthHeaders()
        });
        return response.data;
    },

    // ============================================================================
    // ORDERS
    // ============================================================================
    getAllCommandes: async () => {
        const response = await axios.get(`${API_BASE_URL}/admin/commandes`, {
            headers: createAuthHeaders()
        });
        return response.data;
    },

    getCommandeDetails: async (id) => {
        const response = await axios.get(`${API_BASE_URL}/admin/commandes/${id}`, {
            headers: createAuthHeaders()
        });
        return response.data;
    },

    confirmerCommande: async (id) => {
        const response = await axios.put(`${API_BASE_URL}/admin/commandes/${id}/confirmer`, {}, {
            headers: createAuthHeaders()
        });
        return response.data;
    },

    annulerCommande: async (id) => {
        const response = await axios.put(`${API_BASE_URL}/admin/commandes/${id}/annuler`, {}, {
            headers: createAuthHeaders()
        });
        return response.data;
    },

    livrerCommande: async (id) => {
        const response = await axios.put(`${API_BASE_URL}/admin/commandes/${id}/livrer`, {}, {
            headers: createAuthHeaders()
        });
        return response.data;
    },

    getStatistiquesCommandes: async () => {
        const response = await axios.get(`${API_BASE_URL}/admin/commandes/statistiques`, {
            headers: createAuthHeaders()
        });
        return response.data;
    },

    // ============================================================================
    // PRODUCTS
    // ============================================================================
    getAllProducts: async () => {
        const response = await axios.get(`${API_BASE_URL}/produits`);
        return response.data;
    },

    createProduit: async (produitData) => {
        // Axios detecte automatiquemnt le FormData et met le bon Content-Type
        const response = await axios.post(`${API_BASE_URL}/produits`, produitData, {
            headers: createAuthHeaders()
        });
        return response.data;
    },

    deleteProduit: async (id) => {
        const response = await axios.delete(`${API_BASE_URL}/produits/${id}`, {
            headers: createAuthHeaders()
        });
        return response.data;
    },

    getCommandeDetails: async (id) => {
        const response = await axios.get(`${API_BASE_URL}/admin/commandes/${id}`, {
            headers: createAuthHeaders()
        });
        return response.data;
    },

    ajusterStock: async (id, quantite) => {
        const response = await axios.put(`${API_BASE_URL}/admin/produits/${id}/stock`,
            { quantite },
            { headers: createAuthHeaders() }
        );
        return response.data;
    },

    toggleProduitActif: async (id) => {
        const response = await axios.put(`${API_BASE_URL}/admin/produits/${id}/toggle-actif`, {}, {
            headers: createAuthHeaders()
        });
        return response.data;
    },

    getVentesProduit: async (id) => {
        const response = await axios.get(`${API_BASE_URL}/admin/produits/${id}/ventes`, {
            headers: createAuthHeaders()
        });
        return response.data;
    },

    // ============================================================================
    // USERS
    // ============================================================================
    getAllUtilisateurs: async () => {
        const response = await axios.get(`${API_BASE_URL}/admin/utilisateurs`, {
            headers: createAuthHeaders()
        });
        return response.data;
    },

    getUtilisateurCommandes: async (id) => {
        const response = await axios.get(`${API_BASE_URL}/admin/utilisateurs/${id}/commandes`, {
            headers: createAuthHeaders()
        });
        return response.data;
    },

    createUtilisateur: async (userData) => {
        const response = await axios.post(`${API_BASE_URL}/admin/utilisateurs`, userData, {
            headers: createAuthHeaders()
        });
        return response.data;
    },

    deleteUtilisateur: async (id) => {
        const response = await axios.delete(`${API_BASE_URL}/admin/utilisateurs/${id}`, {
            headers: createAuthHeaders()
        });
        return response.data;
    }
};

export default adminService;
