import React from 'react';
import { Trash2, ArrowLeft, ArrowRight } from 'lucide-react';
import { useProject } from '../context/ProjectContext';
import { Draggable } from '@hello-pangea/dnd';

const TaskCard = ({ task, index }) => {
    const { deleteTask, moveTask } = useProject();

    const handleDelete = () => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            deleteTask(task.id);
        }
    };

    const getNextStatus = () => {
        if (task.status === 'todo') return 'in-progress';
        if (task.status === 'in-progress') return 'done';
        return null;
    };

    const getPrevStatus = () => {
        if (task.status === 'done') return 'in-progress';
        if (task.status === 'in-progress') return 'todo';
        return null;
    };

    return (
        <Draggable draggableId={String(task.id)} index={index}>
            {(provided, snapshot) => (
                <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    className={`bg-white p-5 rounded-xl shadow-sm border-2 border-transparent hover:border-teal-200 transition-all group relative cursor-grab active:cursor-grabbing ${snapshot.isDragging ? 'shadow-2xl ring-2 ring-teal-400 rotate-2 z-50' : 'hover:-translate-y-1'
                        }`}
                    style={{ ...provided.draggableProps.style }}
                >
                    <div className="flex justify-between items-start mb-3">
                        <h4 className="font-bold text-slate-700 leading-snug text-lg">{task.title}</h4>
                    </div>

                    <p className="text-sm text-slate-500 mb-6 leading-relaxed">
                        {task.description}
                    </p>

                    <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                        {/* Navigation Buttons */}
                        <div className="flex space-x-2">
                            {getPrevStatus() && (
                                <button
                                    onClick={() => moveTask(task.id, getPrevStatus())}
                                    className="p-2 bg-slate-100 rounded-lg text-slate-500 hover:text-teal-600 hover:bg-teal-50 transition-colors"
                                    title="Move Back"
                                >
                                    <ArrowLeft className="w-4 h-4" />
                                </button>
                            )}

                            {getNextStatus() && (
                                <button
                                    onClick={() => moveTask(task.id, getNextStatus())}
                                    className="p-2 bg-slate-100 rounded-lg text-slate-500 hover:text-teal-600 hover:bg-teal-50 transition-colors"
                                    title="Move Forward"
                                >
                                    <ArrowRight className="w-4 h-4" />
                                </button>
                            )}
                        </div>

                        {/* Delete Button */}
                        <button
                            onClick={handleDelete}
                            className="p-2 hover:bg-rose-50 rounded-lg text-slate-400 hover:text-rose-500 transition-colors"
                            title="Delete Task"
                        >
                            <Trash2 className="w-4 h-4" />
                        </button>
                    </div>

                    {/* Status Badge */}
                    <span className={`absolute top-4 right-4 h-2 w-2 rounded-full ${task.status === 'todo' ? 'bg-slate-300' :
                        task.status === 'in-progress' ? 'bg-amber-400' :
                            'bg-emerald-400'
                        }`} />
                </div>
            )}
        </Draggable>
    );
};

export default TaskCard;
