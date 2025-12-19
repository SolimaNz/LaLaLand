import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProject } from '../context/ProjectContext';
import { FolderPlus, ArrowRight, Sparkles } from 'lucide-react';

const AddProject = () => {
    const navigate = useNavigate();
    const { addProject } = useProject();
    const [formData, setFormData] = useState({
        title: '',
        description: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.title.trim()) return;

        addProject({
            title: formData.title,
            description: formData.description,
            company: { title: formData.description } // Match API structure roughly
        });

        navigate('/'); // Redirect to Dashboard requirement
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center p-4">
            <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl p-10 relative overflow-hidden group animate-in fade-in zoom-in duration-500">
                {/* Decorative Background Blobs */}
                <div className="absolute -top-20 -right-20 w-64 h-64 bg-teal-100 rounded-full blur-3xl opacity-50 group-hover:scale-110 transition-transform duration-700"></div>
                <div className="absolute -bottom-20 -left-20 w-56 h-56 bg-indigo-100 rounded-full blur-3xl opacity-50 group-hover:scale-110 transition-transform duration-700"></div>

                <div className="relative">
                    <div className="flex items-center space-x-3 mb-8">
                        <div className="bg-teal-50 p-3 rounded-2xl text-teal-600">
                            <FolderPlus className="w-8 h-8" />
                        </div>
                        <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">
                            New Workspace
                        </h2>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div className="group/input">
                            <label className="block text-sm font-bold text-slate-500 mb-2 ml-1 uppercase tracking-wide group-focus-within/input:text-teal-600 transition-colors">
                                Project Title
                            </label>
                            <input
                                type="text"
                                required
                                className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10 outline-none transition-all duration-300 font-medium text-lg text-slate-700 placeholder:text-slate-300"
                                placeholder="e.g. Q4 Marketing Campaign"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            />
                        </div>

                        <div className="group/input">
                            <label className="block text-sm font-bold text-slate-500 mb-2 ml-1 uppercase tracking-wide group-focus-within/input:text-teal-600 transition-colors">
                                Description
                            </label>
                            <textarea
                                rows="3"
                                required
                                className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10 outline-none transition-all duration-300 font-medium text-slate-700 placeholder:text-slate-300 resize-none"
                                placeholder="What is this workspace for?"
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold text-lg hover:bg-teal-600 hover:shadow-xl hover:shadow-teal-600/20 active:scale-[0.98] transition-all duration-300 flex items-center justify-center space-x-2 group-hover:translate-y-[-2px]"
                        >
                            <span>Launch Project</span>
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AddProject;
