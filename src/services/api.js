export const fetchProjects = async () => {
    const response = await fetch('https://dummyjson.com/users?limit=10&select=id,firstName,lastName,company,image');
    const data = await response.json();
    return data.users;
};

export const fetchTasks = async () => {
    const response = await fetch('https://dummyjson.com/todos?limit=50'); // Fetch enough to cover users
    const data = await response.json();
    return data.todos;
};
