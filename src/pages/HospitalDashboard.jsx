import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Plus, Briefcase, Users, CheckCircle } from 'lucide-react';
import api from '../lib/api';

const HospitalDashboard = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showPostJob, setShowPostJob] = useState(false);
    const [newJob, setNewJob] = useState({ title: '', description: '', salary: '' });

    useEffect(() => {
        if (!user || user.role !== 'hospital') {
            navigate('/login');
            return;
        }
        fetchJobs();
    }, [user, navigate]);

    const fetchJobs = async () => {
        try {
            // In a real app we'd fetch specific jobs for this hospital
            // For now we just fetch all to keep it simple, or add a dedicated endpoint
            const data = await api.jobs.getAll();
            setJobs(data);
        } catch (error) {
            console.error('Failed to fetch jobs:', error);
        } finally {
            setLoading(false);
        }
    };

    const handlePostJob = async (e) => {
        e.preventDefault();
        try {
            await api.jobs.create(newJob);
            alert('Job posted successfully!');
            setShowPostJob(false);
            setNewJob({ title: '', description: '', salary: '' });
            fetchJobs();
        } catch (error) {
            alert(error.message || 'Failed to post job');
        }
    };

    if (loading) return <div className="p-8 text-center">Loading dashboard...</div>;

    return (
        <div className="container mx-auto px-4 py-8 max-w-7xl animate-fade-in-up">
            <header className="flex justify-between items-center mb-10">
                <div>
                    <h1 className="text-3xl font-bold text-primary-900">Hospital Dashboard</h1>
                    <p className="text-slate-500">Welcome back, {user.name}</p>
                </div>
                <button
                    onClick={() => setShowPostJob(true)}
                    className="btn btn-primary flex items-center gap-2"
                >
                    <Plus className="h-5 w-5" /> Post New Job
                </button>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                <div className="card-glass p-6 border-l-4 border-primary-600">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-primary-50 rounded-lg text-primary-600">
                            <Briefcase className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-sm text-slate-500 font-medium">Active Jobs</p>
                            <h3 className="text-2xl font-bold text-slate-900">{jobs.length}</h3>
                        </div>
                    </div>
                </div>
                <div className="card-glass p-6 border-l-4 border-accent-teal">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-teal-50 rounded-lg text-accent-teal">
                            <Users className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-sm text-slate-500 font-medium">Applications</p>
                            <h3 className="text-2xl font-bold text-slate-900">0</h3>
                        </div>
                    </div>
                </div>
                <div className="card-glass p-6 border-l-4 border-amber-500">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-amber-50 rounded-lg text-amber-500">
                            <CheckCircle className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-sm text-slate-500 font-medium">Fulfilled</p>
                            <h3 className="text-2xl font-bold text-slate-900">0</h3>
                        </div>
                    </div>
                </div>
            </div>

            <h2 className="text-xl font-bold text-slate-900 mb-6">Recent Job Postings</h2>

            <div className="space-y-4">
                {jobs.length === 0 ? (
                    <div className="card-glass p-12 text-center text-slate-500">
                        No jobs posted yet. Click "Post New Job" to get started.
                    </div>
                ) : (
                    jobs.map((job) => (
                        <div key={job.id} className="card-glass p-6 hover:shadow-lg transition-shadow">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900">{job.title}</h3>
                                    <p className="text-slate-500 text-sm mb-4">{job.description}</p>
                                    <div className="flex gap-4 text-xs font-medium">
                                        <span className="bg-primary-50 text-primary-700 px-2 py-1 rounded">Salary: {job.salary}</span>
                                        <span className="bg-teal-50 text-teal-700 px-2 py-1 rounded">Status: {job.status}</span>
                                    </div>
                                </div>
                                <button className="text-primary-600 hover:text-primary-700 font-medium text-sm">View Details</button>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Post Job Modal (Simulated with absolute overlay for now) */}
            {showPostJob && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
                    <div className="card-glass max-w-lg w-full p-8 relative">
                        <button
                            onClick={() => setShowPostJob(false)}
                            className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
                        >
                            ✕
                        </button>
                        <h2 className="text-2xl font-bold mb-6">Post a New Job</h2>
                        <form onSubmit={handlePostJob} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Job Title</label>
                                <input
                                    type="text"
                                    required
                                    className="input-field"
                                    placeholder="e.g. Registered Nurse - ICU"
                                    value={newJob.title}
                                    onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                                <textarea
                                    required
                                    className="input-field min-h-[100px]"
                                    placeholder="Describe the job role and requirements"
                                    value={newJob.description}
                                    onChange={(e) => setNewJob({ ...newJob, description: e.target.value })}
                                ></textarea>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Salary/Rate</label>
                                <input
                                    type="text"
                                    required
                                    className="input-field"
                                    placeholder="e.g. ₹40,000/month or ₹500/hour"
                                    value={newJob.salary}
                                    onChange={(e) => setNewJob({ ...newJob, salary: e.target.value })}
                                />
                            </div>
                            <div className="flex gap-4 justify-end mt-8">
                                <button type="button" onClick={() => setShowPostJob(false)} className="btn btn-secondary">Cancel</button>
                                <button type="submit" className="btn btn-primary">Post Job</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default HospitalDashboard;
