import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useProject } from '../context/ProjectContext';
import { CalendarCheck, ArrowRight, LayoutList } from 'lucide-react';

const AddTask = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { projects, addTask } = useProject();

    // Check if we came from a specific project board
    const preselectedProjectId = location.state?.PRESELECTED_PROJECT_ID || '';

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        projectId: preselectedProjectId,
        status: 'todo'
    });

    // Update projectId if preselected changes (and wasn't manually changed yet)
    useEffect(() => {
        if (preselectedProjectId) {
            setFormData(prev => ({ ...prev, projectId: preselectedProjectId }));
        }
    }, [preselectedProjectId]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.title.trim() || !formData.projectId) return;

        addTask({
            title: formData.title,
            description: formData.description,
            userId: Number(formData.projectId), // Link to Project
            status: formData.status,
            completed: formData.status === 'done'
        });

        // REDIRECT REQUIREMENT: Redirect to specific Project Tasks Page
        navigate(`/project/${formData.projectId}`);
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center p-4">
            <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl p-10 relative overflow-hidden group animate-in fade-in zoom-in duration-500 delay-75">
                {/* Decorative Background Blobs */}
                <div className="absolute -top-32 -left-32 w-80 h-80 bg-emerald-100 rounded-full blur-3xl opacity-50 group-hover:scale-110 transition-transform duration-700"></div>
                <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-teal-100 rounded-full blur-3xl opacity-50 group-hover:scale-110 transition-transform duration-700"></div>

                <div className="relative">
                    <div className="flex items-center space-x-3 mb-8">
                        <div className="bg-emerald-50 p-3 rounded-2xl text-emerald-600">
                            <CalendarCheck className="w-8 h-8" />
                        </div>
                        <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">
                            Create New Task
                        </h2>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="group/input">
                            <label className="block text-sm font-bold text-slate-500 mb-2 ml-1 uppercase tracking-wide group-focus-within/input:text-emerald-600 transition-colors">
                                Task Title
                            </label>
                            <input
                                type="text"
                                required
                                className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all duration-300 font-medium text-lg text-slate-700 placeholder:text-slate-300"
                                placeholder="e.g. Design Homepage"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            />
                        </div>

                        <div className="group/input">
                            <label className="block text-sm font-bold text-slate-500 mb-2 ml-1 uppercase tracking-wide group-focus-within/input:text-emerald-600 transition-colors">
                                Description
                            </label>
                            <textarea
                                rows="4"
                                required
                                className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all duration-300 font-medium text-slate-700 placeholder:text-slate-300 resize-none"
                                placeholder="Detailed description of the task..."
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="group/input">
                                <label className="block text-sm font-bold text-slate-500 mb-2 ml-1 uppercase tracking-wide group-focus-within/input:text-emerald-600 transition-colors">Project</label>
                                <div className="relative">
                                    <select
                                        required
                                        className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all duration-300 font-medium text-slate-700 appearance-none"
                                        value={formData.projectId}
                                        onChange={(e) => setFormData({ ...formData, projectId: e.target.value })}
                                    >
                                        <option value="">Select a Project</option>
                                        {projects.map(p => (
                                            <option key={p.id} value={p.id}>{p.title}</option>
                                        ))}
                                    </select>
                                    <LayoutList className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none w-5 h-5" />
                                </div>
                            </div>

                            <div className="group/input">
                                <label className="block text-sm font-bold text-slate-500 mb-2 ml-1 uppercase tracking-wide group-focus-within/input:text-emerald-600 transition-colors">Status</label>
                                <div className="relative">
                                    <select
                                        className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all duration-300 font-medium text-slate-700 appearance-none"
                                        value={formData.status}
                                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                    >
                                        <option value="todo">To Do</option>
                                        <option value="in-progress">In Progress</option>
                                        <option value="done">Done</option>
                                    </select>
                                    <div className={`absolute right-6 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full ${formData.status === 'todo' ? 'bg-slate-400' :
                                            formData.status === 'in-progress' ? 'bg-amber-400' : 'bg-emerald-400'
                                        }`} />
                                </div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold text-lg hover:bg-emerald-600 hover:shadow-xl hover:shadow-emerald-600/20 active:scale-[0.98] transition-all duration-300 flex items-center justify-center space-x-2 group-hover:translate-y-[-2px]"
                        >
                            <span>Add Task to Board</span>
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AddTask;
