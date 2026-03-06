import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, DollarSign, Calendar, Briefcase } from 'lucide-react';
import api from '../lib/api';

const FreelancerDashboard = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        if (!user || user.role !== 'freelancer') {
            navigate('/login');
            return;
        }
        fetchJobs();
    }, [user, navigate]);

    const fetchJobs = async () => {
        try {
            const data = await api.jobs.getAll();
            setJobs(data);
        } catch (error) {
            console.error('Failed to fetch jobs:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleApply = async (jobId) => {
        try {
            // Placeholder for application logic
            alert('Application submitted successfully!');
            // We could update the UI to show "Applied"
        } catch (error) {
            alert('Failed to apply for job');
        }
    };

    const filteredJobs = jobs.filter(job =>
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.hospital_name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) return <div className="p-8 text-center">Loading dashboard...</div>;

    return (
        <div className="container mx-auto px-4 py-8 max-w-7xl animate-fade-in-up">
            <header className="mb-10">
                <h1 className="text-3xl font-bold text-primary-900 mb-2">Freelancer Dashboard</h1>
                <p className="text-slate-500">Welcome, {user.name}. Find your next healthcare role.</p>
            </header>

            <div className="relative mb-8">
                <Search className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
                <input
                    type="text"
                    placeholder="Search by job title or hospital..."
                    className="input-field pl-12 py-3 shadow-md"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    <h2 className="text-xl font-bold text-slate-900 border-b pb-4">Available Jobs</h2>

                    {filteredJobs.length === 0 ? (
                        <div className="card-glass p-12 text-center text-slate-500">
                            {searchTerm ? 'No jobs match your search.' : 'No jobs available at the moment. Check back later!'}
                        </div>
                    ) : (
                        filteredJobs.map((job) => (
                            <div key={job.id} className="card-glass p-6 hover:shadow-lg transition-all border-l-4 border-primary-600">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-900">{job.title}</h3>
                                        <p className="text-primary-600 font-medium">{job.hospital_name}</p>
                                    </div>
                                    <span className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                                        Active
                                    </span>
                                </div>

                                <p className="text-slate-600 mb-6 line-clamp-2">{job.description}</p>

                                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                                    <div className="flex items-center gap-2 text-slate-500 text-sm">
                                        <MapPin className="h-4 w-4" />
                                        <span>{job.city || 'Remote'}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-slate-500 text-sm">
                                        <DollarSign className="h-4 w-4" />
                                        <span>{job.salary}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-slate-500 text-sm">
                                        <Calendar className="h-4 w-4" />
                                        <span>Post: {new Date(job.created_at).toLocaleDateString()}</span>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <button
                                        onClick={() => handleApply(job.id)}
                                        className="btn btn-primary flex-1 sm:flex-none"
                                    >
                                        Apply Now
                                    </button>
                                    <button className="btn btn-secondary flex-1 sm:flex-none">Save Job</button>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <div className="space-y-6">
                    <h2 className="text-xl font-bold text-slate-900 border-b pb-4">My Status</h2>
                    <div className="card-glass p-6">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="h-16 w-16 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 text-2xl font-bold">
                                {user.name.charAt(0)}
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-900">{user.name}</h3>
                                <p className="text-sm text-slate-500 uppercase tracking-wide font-bold">Verified Professional</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Active Applications</span>
                                <span className="font-bold text-slate-900">0</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Interviews</span>
                                <span className="font-bold text-slate-900">0</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Profile Strength</span>
                                <span className="text-accent-teal font-bold">85%</span>
                            </div>
                        </div>
                    </div>

                    <div className="card-glass p-6 bg-gradient-to-br from-primary-600 to-indigo-700 text-white">
                        <h3 className="font-bold mb-2">Complete your profile</h3>
                        <p className="text-primary-100 text-sm mb-4">Add your certifications and resume to increase your chances by 3x.</p>
                        <button className="w-full bg-white text-primary-600 font-bold py-2 rounded-lg hover:bg-primary-50 transition-colors">
                            Update Profile
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FreelancerDashboard;
