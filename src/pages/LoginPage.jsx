import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const user = await login(formData.email, formData.password);
            alert(`Welcome back, ${user.name}!`);
            if (user.role === 'hospital') {
                navigate('/hospital/dashboard');
            } else {
                navigate('/freelancer/dashboard');
            }
        } catch (error) {
            alert(error.message || 'Login failed');
        }
    };

    return (
        <div className="container mx-auto px-4 py-12 max-w-md animate-fade-in-up">
            <div className="text-center mb-10">
                <h1 className="text-4xl font-bold text-primary-900 mb-2">Login</h1>
                <p className="text-slate-500">Access your dashboard</p>
            </div>

            <div className="card-glass p-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-600 to-accent-teal" />

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />
                            <input
                                type="email"
                                name="email"
                                required
                                className="input-field pl-10"
                                placeholder="name@example.com"
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />
                            <input
                                type="password"
                                name="password"
                                required
                                className="input-field pl-10"
                                placeholder="••••••••"
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <button type="submit" className="w-full btn btn-primary py-3">
                        Login
                    </button>
                </form>

                <div className="mt-8 text-center text-sm text-slate-500">
                    Don't have an account?{' '}
                    <Link to="/" className="text-primary-600 font-medium hover:underline">
                        Get started
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
