import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Activity } from 'lucide-react';

const Layout = ({ children }) => {
    const location = useLocation();
    const isLanding = location.pathname === '/';

    return (
        <div className="flex flex-col min-h-screen bg-bg-body">
            <header className="sticky top-0 z-50 w-full border-b border-primary-900/5 bg-bg-surface/80 backdrop-blur supports-[backdrop-filter]:bg-bg-surface/60">
                <div className="container flex h-16 items-center justify-between px-4 sm:px-8 max-w-7xl mx-auto">
                    <Link to="/" className="flex items-center gap-2 group">
                        <Activity className="h-8 w-8 text-primary-600 transition-transform duration-500 group-hover:rotate-180" />
                        <span className="text-xl font-bold bg-gradient-to-r from-primary-600 to-accent-teal bg-clip-text text-transparent">
                            HealthStaff Connect
                        </span>
                    </Link>

                    <nav className="hidden md:flex items-center gap-6">
                        <Link to="/" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">
                            Home
                        </Link>
                        <Link to="/about" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">
                            About
                        </Link>
                        <Link to="/contact" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">
                            Contact
                        </Link>
                    </nav>
                </div>
            </header>

            <main className="flex-1 w-full mx-auto">
                {children}
            </main>

            <footer className="border-t border-slate-200 bg-slate-50">
                <div className="container py-8 px-4 text-center text-slate-500 text-sm max-w-7xl mx-auto">
                    <p>&copy; {new Date().getFullYear()} HealthStaff Connect. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
