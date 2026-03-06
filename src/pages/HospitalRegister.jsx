import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building, MapPin, Phone, Mail, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const HospitalRegister = () => {
    const navigate = useNavigate();
    const { registerHospital } = useAuth();

    const [formData, setFormData] = useState({
        hospitalName: '',
        branchName: '',
        fullAddress: '',
        city: '',
        hospitalType: '',
        contactEmail: '',
        contactPhone: '',
        password: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await registerHospital({
                ...formData,
                email: formData.contactEmail // Use contactEmail as the login email
            });
            alert('Registration successful! Redirecting to dashboard...');
            navigate('/hospital/dashboard');
        } catch (error) {
            alert(error.message || 'Registration failed');
        }
    };

    return (
        <div className="container mx-auto px-4 py-12 max-w-4xl animate-fade-in-up">
            <div className="text-center mb-10">
                <h1 className="text-4xl font-bold text-primary-900 mb-2">Hospital Registration</h1>
                <p className="text-slate-500">Register your healthcare facility to connect with verified professionals</p>
            </div>

            <div className="card-glass p-8 md:p-12 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-600 to-accent-teal" />

                <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 mb-8 text-blue-800 text-sm">
                    <strong>Please provide accurate information.</strong> All details will be verified before account activation.
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Hospital Name <span className="text-red-500">*</span></label>
                        <div className="relative">
                            <Building className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />
                            <input
                                type="text"
                                name="hospitalName"
                                required
                                className="input-field pl-10"
                                placeholder="Enter full hospital name"
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Branch Name</label>
                        <input
                            type="text"
                            name="branchName"
                            className="input-field"
                            placeholder="Leave blank if not applicable"
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Full Address <span className="text-red-500">*</span></label>
                        <div className="relative">
                            <MapPin className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />
                            <textarea
                                name="fullAddress"
                                required
                                className="input-field pl-10 min-h-[100px]"
                                placeholder="Enter complete address"
                                onChange={handleChange}
                            ></textarea>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">City <span className="text-red-500">*</span></label>
                            <input
                                type="text"
                                name="city"
                                required
                                className="input-field"
                                placeholder="Enter city"
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Hospital Type <span className="text-red-500">*</span></label>
                            <select name="hospitalType" required className="input-field" onChange={handleChange}>
                                <option value="">Select type</option>
                                <option value="Private">Private</option>
                                <option value="Government">Government</option>
                                <option value="Clinic">Clinic</option>
                                <option value="Nursing Home">Nursing Home</option>
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Contact Email <span className="text-red-500">*</span></label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />
                                <input
                                    type="email"
                                    name="contactEmail"
                                    required
                                    className="input-field pl-10"
                                    placeholder="hospital@example.com"
                                    onChange={handleChange}
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Contact Phone <span className="text-red-500">*</span></label>
                            <div className="relative">
                                <Phone className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />
                                <input
                                    type="tel"
                                    name="contactPhone"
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
                            Register Hospital
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default HospitalRegister;
