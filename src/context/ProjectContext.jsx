import React, { createContext, useContext, useState, useEffect } from 'react';
import { fetchProjects, fetchTasks } from '../services/api';

const ProjectContext = createContext();

export const useProject = () => useContext(ProjectContext);

export const ProjectProvider = ({ children }) => {
    const [projects, setProjects] = useState([]);
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            try {
                // Load from LocalStorage if available

                // Load from LocalStorage if available (Tasks Only - we force Projects update)
                // Load from LocalStorage if available
                const localProjects = JSON.parse(localStorage.getItem('projects'));
                const localTasks = JSON.parse(localStorage.getItem('tasks'));

                // TASKS: Load local or fetch
                if (localTasks) {
                    setTasks(localTasks);
                } else {
                    const todosData = await fetchTasks();
                    const mappedTasks = todosData.map(todo => ({
                        id: todo.id,
                        title: todo.todo,
                        description: "Fetched task description... (Placeholder)",
                        status: todo.completed ? 'done' : 'todo',
                        userId: todo.userId
                    })).filter(t => t.userId <= 4);
                    setTasks(mappedTasks);
                }

                // PROJECTS: Smart Load
                // 1. Define the mandatory 4 custom projects
                const customProjects = [
                    { id: 1, title: "Soliman", description: "Project Manager & Lead", image: "https://ui-avatars.com/api/?name=Soliman&background=0d9488&color=fff" },
                    { id: 2, title: "Ziad Helmy", description: "Backend & API Integration", image: "https://ui-avatars.com/api/?name=Ziad+Helmy&background=0d9488&color=fff" },
                    { id: 3, title: "Ziad Ghazi", description: "Frontend Architecture", image: "https://ui-avatars.com/api/?name=Ziad+Ghazi&background=0d9488&color=fff" },
                    { id: 4, title: "Ismail", description: "DevOps & Deployment", image: "https://ui-avatars.com/api/?name=Ismail&background=0d9488&color=fff" },
                ];

                // 2. SMART MERGE:
                // Always take the Core Projects from CODE (so your edits update immediately)
                // But keep any EXTRA projects the user added from LocalStorage

                let finalProjects = [...customProjects];

                if (localProjects) {
                    // Find projects that are NOT in the core list (ID > 4 or generated IDs)
                    const userProjects = localProjects.filter(p => p.id > 4);
                    finalProjects = [...customProjects, ...userProjects];
                }

                setProjects(finalProjects);

                setLoading(false);


            } catch (error) {
                console.error("Failed to load data", error);
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, []);

    // Save to LocalStorage on changes
    useEffect(() => {
        if (!loading) {
            localStorage.setItem('projects', JSON.stringify(projects));
            localStorage.setItem('tasks', JSON.stringify(tasks));
        }
    }, [projects, tasks, loading]);

    // Actions
    const addProject = (newProject) => {
        const project = {
            ...newProject,
            id: Date.now(), // Generate local ID
            image: 'https://via.placeholder.com/150' // Placeholder
        };
        setProjects([...projects, project]);
    };

    const addTask = (newTask) => {
        const task = {
            ...newTask,
            id: Date.now(),
            status: newTask.status || 'todo'
        };
        setTasks([...tasks, task]);
    };

    const deleteTask = (taskId) => {
        setTasks(tasks.filter(t => t.id !== taskId));
    };

    const moveTask = (taskId, newStatus) => {
        setTasks(tasks.map(t =>
            t.id === taskId ? { ...t, status: newStatus } : t
        ));
    };

    const deleteProject = (projectId) => {
        setProjects(projects.filter(p => p.id !== projectId));
        setTasks(tasks.filter(t => t.userId !== projectId && t.userId !== Number(projectId)));
    };

    const getProjectTasks = (projectId) => {
        return tasks.filter(t => t.userId === projectId || t.userId === Number(projectId));
    };

    const getProjectTaskCount = (projectId) => {
        return getProjectTasks(projectId).length;
    };

    return (
        <ProjectContext.Provider value={{
            projects,
            tasks,
            loading,
            addProject,
            addTask,
            deleteTask,
            moveTask,
            deleteProject,
            getProjectTasks,
            getProjectTaskCount
        }}>
            {children}
        </ProjectContext.Provider>
    );
};
