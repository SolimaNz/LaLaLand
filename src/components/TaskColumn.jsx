import React from 'react';
import TaskCard from './TaskCard';
import { Droppable } from '@hello-pangea/dnd';

const TaskColumn = ({ title, status, tasks }) => {
    const columnTasks = tasks.filter(t => t.status === status);

    const getHeaderStyle = () => {
        switch (status) {
            case 'todo': return 'text-slate-700';
            case 'in-progress': return 'text-amber-700';
            case 'done': return 'text-emerald-700';
            default: return 'text-gray-700';
        }
    };

    return (

        <div className="flex flex-col bg-slate-50/50 rounded-2xl border border-slate-200/60 shadow-inner relative overflow-hidden group">
            {/* Top Color Accent */}
            <div className={`h-1.5 w-full ${status === 'todo' ? 'bg-slate-400' :
                status === 'in-progress' ? 'bg-amber-400' :
                    'bg-emerald-400'
                }`} />

            <div className="p-4 flex justify-between items-center bg-white/40 backdrop-blur-sm">
                <h3 className="font-extrabold uppercase tracking-widest text-xs">{title}</h3>
                <span className="bg-white/80 px-2.5 py-0.5 rounded-full text-xs font-bold shadow-sm">
                    {columnTasks.length}
                </span>
            </div>

            <Droppable droppableId={status}>
                {(provided, snapshot) => (
                    <div
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                        className={`p-4 flex-1 overflow-y-auto space-y-3 min-h-[500px] transition-colors ${snapshot.isDraggingOver ? 'bg-black/5' : ''
                            }`}
                    >
                        {columnTasks.length === 0 && !snapshot.isDraggingOver ? (
                            <div className="text-center py-8 text-gray-400 italic text-sm">
                                No tasks in this column
                            </div>
                        ) : (
                            columnTasks.map((task, index) => (
                                <TaskCard key={task.id} task={task} index={index} />
                            ))
                        )}
                        {provided.placeholder}
                    </div>
                )}
            </Droppable>
        </div>
    );
};

export default TaskColumn;
