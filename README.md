Employee Management System

A modern Employee Management System built with React, Vite, and Tailwind CSS. The application provides separate experiences for administrators and employees, with authentication, dashboards, and task management functionality.

🚀 Features

🔐 Authentication

Employee/Admin login
User-based access to different dashboards

👨‍💼 Admin Dashboard

View employee/task information
Create and manage tasks
Monitor task progress
Track overall task statistics

👨‍💻 Employee Dashboard

View assigned tasks
Manage task status
Track completed, failed, accepted, and new tasks

📋 Task Management

Create new tasks
View all tasks
Accept assigned tasks
Mark tasks as completed
Mark tasks as failed
Track task status

📊 Task Statistics

New tasks
Accepted tasks
Completed tasks
Failed tasks

🎨 Responsive UI

Clean dashboard interface
Tailwind CSS styling
Component-based React architecture
🛠️ Tech Stack
Frontend
React 19
Vite
Tailwind CSS 4
JavaScript (JSX)
React Hooks
Development Tools
ESLint
Vite
npm

📁 Project Structure
Employee-Management-System-
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── Auth/
│   │   │   └── Login.jsx
│   │   │
│   │   ├── Dashboard/
│   │   │   ├── AdminDashboard.jsx
│   │   │   └── EmployeeDashboard.jsx
│   │   │
│   │   ├── TaskList/
│   │   │   ├── AcceptTask.jsx
│   │   │   ├── CompleteTask.jsx
│   │   │   ├── FailedTask.jsx
│   │   │   ├── NewTask.jsx
│   │   │   └── TaskList.jsx
│   │   │
│   │   └── other/
│   │       ├── AllTask.jsx
│   │       ├── CreateTask.jsx
│   │       ├── Header.jsx
│   │       └── TaskListNumbers.jsx
│   │
│   ├── context/
│   ├── utils/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── public/
├── package.json
├── vite.config.js
├── eslint.config.js
└── README.md

⚙️ Getting Started
Prerequisites

Make sure you have the following installed:

Node.js
npm
1. Clone the repository
git clone https://github.com/bhumika-1024/Employee-Management-System-.git

2. Navigate to the project
cd Employee-Management-System-

3. Install dependencies
npm install

4. Start the development server
npm run dev


The application will be available at the local URL provided by Vite, typically:

http://localhost:5173

📜 Available Scripts
Start development server
npm run dev

Create production build
npm run build

Preview production build
npm run preview

Run ESLint
npm run lint

🔄 Application Flow
                    ┌───────────────┐
                    │     Login     │
                    └───────┬───────┘
                            │
                 ┌──────────┴──────────┐
                 │                     │
            Admin User            Employee User
                 │                     │
                 ▼                     ▼
        ┌────────────────┐    ┌─────────────────┐
        │ Admin Dashboard│    │Employee Dashboard│
        └───────┬────────┘    └────────┬────────┘
                │                      │
                ▼                      ▼
         Create / Manage          View Assigned
             Tasks                    Tasks
                │                      │
                └──────────┬───────────┘
                           ▼
                    Task Status Updates
                           │
              ┌────────────┼────────────┐
              ▼            ▼            ▼
             New       Completed      Failed
                         / Accepted

🎯 Task Management

Tasks move through different states depending on the employee's actions.

Status	Description
🆕 New	Task has been assigned but not accepted
✅ Accepted	Employee has accepted the task
🎉 Completed	Employee has completed the task
❌ Failed	Task has been marked as failed
🧩 Component Architecture

The application uses reusable React components to separate different responsibilities.

Authentication

The Auth components handle the login experience.

Dashboards

Separate dashboard components provide different interfaces for administrators and employees.

Task Components

Task functionality is split into individual components for different states:

NewTask
AcceptTask
CompleteTask
FailedTask
TaskList

This makes the task workflow easier to maintain and extend.

🎨 Styling

The application uses Tailwind CSS for styling and responsive UI development.

Tailwind is integrated through the Vite configuration, allowing utility classes to be used throughout the React components.

🧠 What This Project Demonstrates

This project demonstrates practical frontend development concepts including:

React component architecture
React state management
Conditional rendering
User authentication flow
Role-based dashboard rendering
Task state management
Reusable components
Context-based application state
Responsive UI development
Tailwind CSS
Vite development workflow
🔮 Future Improvements

Some potential improvements for future versions include:

 Connect the application to a backend API
 Add persistent database storage
 Implement JWT-based authentication
 Add employee CRUD operations
 Add employee search and filtering
 Add task deadlines and priorities
 Add notifications
 Add analytics and charts
 Add dark/light theme switching
 Deploy the application
📌 Project Status

🚧 In Development

The current version focuses on the frontend implementation of the Employee Management System and its employee/admin task-management workflow.

👩‍💻 Author

Bhumika

GitHub: @bhumika-1024

⭐ Support

If you found this project useful or interesting, consider giving the repository a ⭐ on GitHub.
