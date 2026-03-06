import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Phone, Mail, Lock, Stethoscope } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const FreelancerRegister = () => {
    const navigate = useNavigate();
    const { registerFreelancer } = useAuth();

    const [formData, setFormData] = useState({
        fullName: '',
        specialty: '',
        email: '',
        phone: '',
        password: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await registerFreelancer(formData);
            alert('Registration successful! Redirecting to dashboard...');
            navigate('/freelancer/dashboard');
        } catch (error) {
            alert(error.message || 'Registration failed');
        }
    };

    return (
        <div className="container mx-auto px-4 py-12 max-w-4xl animate-fade-in-up">
            <div className="text-center mb-10">
                <h1 className="text-4xl font-bold text-primary-900 mb-2">Freelancer Registration</h1>
                <p className="text-slate-500">Join our network of healthcare professionals</p>
            </div>

            <div className="card-glass p-8 md:p-12 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-600 to-accent-teal" />

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Full Name <span className="text-red-500">*</span></label>
                        <div className="relative">
                            <User className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />
                            <input
                                type="text"
                                name="fullName"
                                required
                                className="input-field pl-10"
                                placeholder="Enter your full name"
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Specialty <span className="text-red-500">*</span></label>
                        <div className="relative">
                            <Stethoscope className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />
                            <select name="specialty" required className="input-field pl-10" onChange={handleChange}>
                                <option value="">Select your specialty</option>
                                <option value="Doctor">Doctor</option>
                                <option value="Nurse">Nurse</option>
                                <option value="Technician">Technician</option>
                                <option value="Administrative">Administrative</option>
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Email <span className="text-red-500">*</span></label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    className="input-field pl-10"
                                    placeholder="your@email.com"
                                    onChange={handleChange}
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Phone <span className="text-red-500">*</span></label>
                            <div className="relative">
                                <Phone className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />
                                <input
                                    type="tel"
                                    name="phone"
                                    required
                                    className="input-field pl-10"
                                    placeholder="+91 XXXXXXXXXX"
                                    onChange={handleChange}
                                />
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Password <span className="text-red-500">*</span></label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />
                            <input
                                type="password"
                                name="password"
                                required
                                className="input-field pl-10"
                                placeholder="Create a strong password"
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="flex gap-4 justify-end mt-8">
                        <button type="button" onClick={() => navigate('/')} className="btn btn-secondary">
                            Cancel
                        </button>
                        <button type="submit" className="btn btn-primary">
                            Register as Freelancer
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default FreelancerRegister;
