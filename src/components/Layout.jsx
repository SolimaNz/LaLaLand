import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Aperture, LayoutGrid, PlusCircle } from 'lucide-react';

const Layout = () => {
    const location = useLocation();

    const isActive = (path) => location.pathname === path ? 'bg-teal-700 text-white' : 'text-teal-100 hover:bg-teal-800';

    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
            <nav className="bg-teal-900 text-white shadow-xl">
                <div className="container mx-auto px-6">
                    <div className="flex items-center justify-between h-20">
                        <Link to="/" className="flex items-center space-x-3 font-bold text-2xl tracking-tight">
                            <Aperture className="w-8 h-8 text-teal-400" />
                            <span>LaLaLand Group</span>
                        </Link>

                        <div className="flex space-x-2">
                            <Link
                                to="/"
                                className={`flex items-center space-x-2 px-4 py-2.5 rounded-full transition-all duration-300 ${isActive('/')}`}
                            >
                                <LayoutGrid className="w-5 h-5" />
                                <span className="font-medium">Our Dashboard</span>
                            </Link>
                            <Link
                                to="/add-project"
                                className={`flex items-center space-x-2 px-4 py-2.5 rounded-full transition-all duration-300 ${isActive('/add-project')}`}
                            >
                                <PlusCircle className="w-5 h-5" />
                                <span className="font-medium">Add a New Project</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            <main className="container mx-auto px-6 py-10">
                <Outlet />
            </main>
        </div>
    );
};
export default Layout;
