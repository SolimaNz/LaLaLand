import React from 'react';
import { useProject } from '../context/ProjectContext';
import ProjectCard from '../components/ProjectCard';
import { Loader2 } from 'lucide-react';

const Dashboard = () => {
    const { projects, loading } = useProject();

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
            </div>
        );
    }

    return (
        <div>
            <header className="mb-10 text-center md:text-left">
                <h1 className="text-4xl font-extrabold text-slate-800 tracking-tight">Team Overview</h1>
                <p className="text-slate-500 mt-2 text-lg">Active projects for the core team.</p>
            </header>

            {projects.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-lg border border-dashed border-gray-300">
                    <p className="text-gray-500">No projects found. Create your first project!</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map(project => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Dashboard;
