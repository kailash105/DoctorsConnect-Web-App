import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, UserCircle2, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const LandingPage = () => {
    const { user } = useAuth();

    return (
        <div className="flex flex-col items-center">
            {/* Hero Section */}
            <section className="w-full py-20 px-4 flex flex-col items-center justify-center text-center animate-fade-in-up">
                <h1 className="text-5xl md:text-6xl font-extrabold mb-6 tracking-tight text-primary-900 leading-tight">
                    Welcome to <br />
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-accent-teal">
                        Healthcare Staffing
                    </span>
                </h1>
                <p className="text-xl text-slate-500 mb-12 max-w-2xl font-light">
                    Connecting verified healthcare professionals with hospitals for seamless staffing solutions.
                </p>

                {user && (
                    <div className="mb-12">
                        <Link
                            to={user.role === 'hospital' ? '/hospital/dashboard' : '/freelancer/dashboard'}
                            className="btn btn-primary px-8 py-3 text-lg"
                        >
                            Go to your Dashboard &rarr;
                        </Link>
                    </div>
                )}

                {/* Option Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl w-full px-4">
                    {/* Hospital Card */}
                    <Link to="/hospital/register" className="group">
                        <div className="card-glass h-full p-10 flex flex-col items-center text-center relative overflow-hidden group-hover:border-primary-500/30">
                            <div className="w-20 h-20 bg-primary-50 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary-600 transition-colors duration-300">
                                <Building2 className="w-10 h-10 text-primary-600 group-hover:text-white transition-colors duration-300" />
                            </div>
                            <h2 className="text-2xl font-bold text-primary-900 mb-3">I represent a Hospital</h2>
                            <p className="text-slate-500 mb-8 flex-grow">
                                Post staffing requirements and find verified healthcare professionals for your facility
                            </p>
                            <div className="w-12 h-12 rounded-full border-2 border-slate-200 flex items-center justify-center text-slate-400 group-hover:bg-primary-50 group-hover:border-primary-500 group-hover:text-primary-600 transition-all duration-300">
                                <span className="text-xl">&rarr;</span>
                            </div>
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        </div>
                    </Link>

                    {/* Freelancer Card */}
                    <Link to="/freelancer/warning" className="group">
                        <div className="card-glass h-full p-10 flex flex-col items-center text-center relative overflow-hidden group-hover:border-accent-teal/30">
                            <div className="w-20 h-20 bg-teal-50 rounded-full flex items-center justify-center mb-6 group-hover:bg-accent-teal transition-colors duration-300">
                                <UserCircle2 className="w-10 h-10 text-accent-teal group-hover:text-white transition-colors duration-300" />
                            </div>
                            <h2 className="text-2xl font-bold text-primary-900 mb-3">I am a Professional</h2>
                            <p className="text-slate-500 mb-8 flex-grow">
                                Find short-term, emergency, holiday, or overtime opportunities at healthcare facilities
                            </p>
                            <div className="w-12 h-12 rounded-full border-2 border-slate-200 flex items-center justify-center text-slate-400 group-hover:bg-teal-50 group-hover:border-accent-teal group-hover:text-accent-teal transition-all duration-300">
                                <span className="text-xl">&rarr;</span>
                            </div>
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent-teal to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        </div>
                    </Link>
                </div>
            </section>

            {/* Features Section */}
            <section className="w-full bg-white py-24 px-4 skew-y-3 relative z-10 -mt-10">
                <div className="-skew-y-3 container mx-auto max-w-6xl">
                    <h2 className="text-3xl md:text-4xl font-bold text-center text-primary-900 mb-16">
                        Why Choose HealthStaff Connect?
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((feature, idx) => (
                            <div key={idx} className="p-6 text-center border border-slate-100 rounded-2xl bg-white shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                                <div className="w-14 h-14 mx-auto bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4 text-xl font-bold">
                                    <CheckCircle2 />
                                </div>
                                <h3 className="text-lg font-bold text-primary-900 mb-2">{feature.title}</h3>
                                <p className="text-slate-500 text-sm leading-relaxed">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

const features = [
    { title: "Verified Professionals", desc: "All healthcare staff undergo strict verification processes." },
    { title: "Task-Based Roles", desc: "Clear, specific role definitions for transparency." },
    { title: "Emergency Support", desc: "24/7 availability for urgent staffing needs." },
    { title: "Safe & Ethical", desc: "Full compliance with healthcare regulations." }
];

export default LandingPage;
