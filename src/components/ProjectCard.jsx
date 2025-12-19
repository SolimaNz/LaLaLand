import React from 'react';
import { Link } from 'react-router-dom';
import { Folder, ListTodo, ArrowRight, Trash2 } from 'lucide-react';
import { useProject } from '../context/ProjectContext';

const ProjectCard = ({ project }) => {
    const { getProjectTaskCount, deleteProject } = useProject();
    const taskCount = getProjectTaskCount(project.id);

    return (
        <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col h-full group">
            <div className="p-8 flex-grow">
                <div className="flex items-center space-x-4 mb-6">
                    <div className="bg-teal-50 p-3 rounded-xl text-teal-600 group-hover:bg-teal-600 group-hover:text-white transition-colors duration-300">
                        <Folder className="w-8 h-8" />
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold text-slate-800 leading-tight">
                            {project.title}
                        </h3>
                        <span className="text-xs font-semibold tracking-wider text-slate-400 uppercase">Active Workspace</span>
                    </div>
                </div>

                <p className="text-slate-500 mb-8 text-base leading-relaxed">
                    {project.description}
                </p>

                <div className="flex items-center text-slate-400 text-sm font-medium">
                    <ListTodo className="w-5 h-5 mr-2" />
                    <span>{taskCount} Pending Tasks</span>
                </div>
            </div>

            <div className="px-8 pb-8 flex space-x-3">
                <Link
                    to={`/project/${project.id}`}
                    className="flex-1 inline-flex items-center justify-center px-6 py-4 bg-slate-50 border-2 border-transparent rounded-xl text-slate-700 hover:border-teal-500 hover:text-teal-700 hover:bg-teal-50 transition-all duration-200 font-bold tracking-wide"
                >
                    Open Board
                    <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
                <button
                    onClick={() => {
                        if (window.confirm('Are you sure you want to delete this project? All tasks will be lost.')) {
                            deleteProject(project.id);
                        }
                    }}
                    className="px-4 py-4 bg-rose-50 border-2 border-transparent rounded-xl text-rose-500 hover:border-rose-300 hover:bg-rose-100 transition-all duration-200"
                    title="Delete Project"
                >
                    <Trash2 className="w-6 h-6" />
                </button>
            </div>
        </div>
    );
};

export default ProjectCard;
