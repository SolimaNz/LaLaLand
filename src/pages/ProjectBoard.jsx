import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProject } from '../context/ProjectContext';
import TaskColumn from '../components/TaskColumn';
import { ArrowLeft, Plus, Search } from 'lucide-react';
import { DragDropContext } from '@hello-pangea/dnd';

const ProjectBoard = () => {
    const { id } = useParams();
    const { projects, getProjectTasks, loading, moveTask } = useProject();
    const [searchQuery, setSearchQuery] = useState('');

    if (loading) return <div>Loading...</div>;

    // Ensure ID comparison works for both string (URL) and number (API) types
    const project = projects.find(p => p.id == id);
    const tasks = getProjectTasks(Number(id));

    const filteredTasks = tasks.filter(task =>
        task.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const onDragEnd = (result) => {
        const { destination, draggableId } = result;

        // Dropped outside or in same place
        if (!destination) return;
        if (destination.droppableId === result.source.droppableId) return;

        // Move logic
        // We cast draggableId to Number because our IDs are numbers (API/Date.now)
        // destination.droppableId corresponds to the status ('todo', 'in-progress', 'done')
        moveTask(Number(draggableId), destination.droppableId);
    };

    if (!project) {
        return (
            <div className="text-center py-12">
                <h2 className="text-2xl font-bold text-gray-800">Project Not Found</h2>
                <Link to="/" className="text-indigo-600 hover:underline mt-4 inline-block">
                    Return to Dashboard
                </Link>
            </div>
        );
    }

    return (

        <div className="h-[calc(100vh-8rem)] flex flex-col relative">
            <header className="mb-6 flex flex-col space-y-4">
                <div>
                    <Link to="/" className="inline-flex items-center text-slate-500 hover:text-teal-600 mb-2 transition-colors font-medium">
                        <ArrowLeft className="w-4 h-4 mr-1" />
                        Back to Dashboard
                    </Link>
                    <div className="flex items-baseline space-x-4">
                        <h1 className="text-4xl font-extrabold text-slate-800 tracking-tight">{project.title}</h1>
                        <span className="bg-teal-100 text-teal-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                            Kanban Board
                        </span>
                    </div>
                    <p className="text-slate-500 mt-2 text-lg max-w-2xl">{project.description}</p>
                </div>

                {/* Search Bar */}
                <div className="relative max-w-md">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                        type="text"
                        placeholder="Search tasks..."
                        className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all shadow-sm"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </header>

            <DragDropContext onDragEnd={onDragEnd}>
                <div className="flex-1 overflow-x-auto overflow-y-hidden pb-4">
                    <div className="h-full flex flex-col md:flex-row gap-8 min-w-[300px]">
                        <div className="flex-1 min-w-[300px]">
                            <TaskColumn title="To Do" status="todo" tasks={filteredTasks} />
                        </div>
                        <div className="flex-1 min-w-[300px]">
                            <TaskColumn title="In Progress" status="in-progress" tasks={filteredTasks} />
                        </div>
                        <div className="flex-1 min-w-[300px]">
                            <TaskColumn title="Done" status="done" tasks={filteredTasks} />
                        </div>
                    </div>
                </div>
            </DragDropContext>

            {/* Floating Action Button (FAB) for New Task */}
            <Link
                to="/add-task"
                state={{ PRESELECTED_PROJECT_ID: project.id }}
                className="fixed bottom-10 right-10 bg-teal-600 text-white p-4 rounded-full shadow-2xl hover:bg-teal-500 hover:scale-110 active:scale-95 transition-all duration-300 z-50 group flex items-center gap-2 pr-6 pl-5"
            >
                <Plus className="w-8 h-8" />
                <span className="font-bold text-lg hidden group-hover:block transition-all duration-300 whitespace-nowrap">
                    New Task
                </span>
            </Link>
        </div>
    );
};

export default ProjectBoard;
