Employee Management System

A simple Employee Management System built using React, Vite, and Tailwind CSS.

The application has separate dashboards for Admin and Employee, allowing admins to create and assign tasks while employees can manage their assigned tasks.

🚀 Features
Admin and Employee login
Separate Admin and Employee dashboards
Create and assign tasks
View assigned tasks
Accept tasks
Complete tasks
Mark tasks as failed
Task statistics
LocalStorage for data persistence
Responsive UI with Tailwind CSS
🛠️ Tech Stack
React 19
Vite
Tailwind CSS
JavaScript / JSX
React Context API
LocalStorage
📁 Project Structure
src/
│
├── components/
│   ├── Auth/
│   │   └── Login.jsx
│   │
│   ├── Dashboard/
│   │   ├── AdminDashboard.jsx
│   │   └── EmployeeDashboard.jsx
│   │
│   ├── TaskList/
│   │   ├── TaskList.jsx
│   │   ├── NewTask.jsx
│   │   ├── AcceptTask.jsx
│   │   ├── CompleteTask.jsx
│   │   └── FailedTask.jsx
│   │
│   └── other/
│       ├── Header.jsx
│       ├── CreateTask.jsx
│       ├── AllTask.jsx
│       └── TaskListNumbers.jsx
│
├── context/
│   └── AuthProvider.jsx
│
├── utils/
│   └── LocalStorage.jsx
│
├── App.jsx
├── main.jsx
└── index.css

🔄 How It Works
Login
  │
  ├── Admin
  │     └── Create & Assign Tasks
  │
  └── Employee
        └── Manage Assigned Tasks
                │
                ├── New
                ├── Accepted
                ├── Completed
                └── Failed

⚙️ Installation
1. Clone the repository
git clone https://github.com/bhumika-1024/Employee-Management-System-.git

2. Go to the project folder
cd Employee-Management-System-

3. Install dependencies
npm install

4. Start the application
npm run dev


Open the URL shown in the terminal, usually:

http://localhost:5173

📜 Available Commands
npm run dev       # Start development server
npm run build     # Build for production
npm run preview   # Preview production build
npm run lint      # Run ESLint

📌 Project Status

🚧 In Development

👩‍💻 Author

Bhumika

GitHub: @bhumika-1024

⭐ If you like the project, consider giving it a star!