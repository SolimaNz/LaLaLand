# LaLaLand Group Workspace (React Task Manager)

A task management dashboard inspired by Trello and Asana, built as a Single Page Application (SPA) using React. This project manages projects and tasks using a local state synced with LocalStorage, initially seeding data from the DummyJSON API.

## Features

### 1. Dashboard
- Displays a grid of active projects.
- Shows project details (Title, Description) and dynamic task counts.
- **Bonus**: Delete projects with confirmation.

### 2. Project Board (Kanban)
- Visual Kanban board with 3 columns: **To Do**, **In Progress**, **Done**.
- **Bonus**: Drag & Drop functionality to move tasks between columns.
- **Bonus**: Real-time task search and filtering.
- Delete individual tasks.

### 3. Forms
- **Add Task**: Create new tasks assigned to specific projects/statuses.
- **Add Project**: Create new workspaces.

### 4. Technical Constraints & Bonuses
- **No UI Libraries**: Built entirely with standard HTML/CSS and **Tailwind CSS**.
- **API**: Uses `dummyjson.com` for initial data fetching.
- **Persistence**: **Bonus** LocalStorage implementation saves all data across reloads.
- **Routing**: Full client-side routing with `react-router-dom`.

## Installation & Parsing

1.  Clone the repository.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```

## Team Roles (Implemented Logic)

*   **Routing & Layout**: Implemented in `App.jsx`, `Layout.jsx` (Navbar).
*   **UI Components**: Implemented `ProjectCard.jsx`, `TaskCard.jsx`, `TaskColumn.jsx`.
*   **API & State Logic**: Handled in `ProjectContext.jsx` and `api.js`.
*   **Forms**: Implemented in `AddTask.jsx` and `AddProject.jsx`.

---
*Built for the LaLaLand Group Assignment*
