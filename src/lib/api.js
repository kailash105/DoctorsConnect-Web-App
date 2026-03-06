const API_URL = 'http://localhost:5000/api';

const api = {
    async request(endpoint, options = {}) {
        const token = localStorage.getItem('token');
        const headers = {
            'Content-Type': 'application/json',
            ...(token && { 'Authorization': `Bearer ${token}` }),
            ...options.headers,
        };

        const response = await fetch(`${API_URL}${endpoint}`, {
            ...options,
            headers,
        });

        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.error || 'Something went wrong');
        }
        return data;
    },

    auth: {
        async registerHospital(data) {
            return api.request('/auth/register/hospital', {
                method: 'POST',
                body: JSON.stringify(data),
            });
        },
        async registerFreelancer(data) {
            return api.request('/auth/register/freelancer', {
                method: 'POST',
                body: JSON.stringify(data),
            });
        },
        async login(email, password) {
            return api.request('/auth/login', {
                method: 'POST',
                body: JSON.stringify({ email, password }),
            });
        },
    },

    jobs: {
        async getAll() {
            return api.request('/jobs');
        },
        async create(jobData) {
            return api.request('/jobs', {
                method: 'POST',
                body: JSON.stringify(jobData),
            });
        },
    },
};

export default api;
