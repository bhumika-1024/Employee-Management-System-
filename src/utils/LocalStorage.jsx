

const employees = [
  {
    id: 1,
    firstName: "Aarav",
    email: "employee1@example.com",
    password: "123",

    taskCount: {
      active: 3,
      newTask: 2,
      completed: 1,
      failed: 1
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Design Login Page",
        taskDescription: "Create a responsive login page for the employee portal.",
        taskDate: "2026-08-20",
        category: "Design"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Fix Navigation Bug",
        taskDescription: "Fix the navigation issue that occurs on smaller screen sizes.",
        taskDate: "2026-08-21",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Update Documentation",
        taskDescription: "Update the project documentation with the latest API changes.",
        taskDate: "2026-08-18",
        category: "Documentation"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Database Migration",
        taskDescription: "Migrate the old employee database to the new schema.",
        taskDate: "2026-08-17",
        category: "Database"
      },
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Prepare Weekly Report",
        taskDescription: "Prepare and submit the weekly employee activity report.",
        taskDate: "2026-08-22",
        category: "Report"
      }
    ]
  },

  {
    id: 2,
    firstName: "Priya",
    email: "employee2@example.com",
    password: "123",

    taskCount: {
      active: 3,
      newTask: 1,
      completed: 2,
      failed: 0
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Create Dashboard",
        taskDescription: "Build the main dashboard for the employee management system.",
        taskDate: "2026-08-20",
        category: "Development"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "API Integration",
        taskDescription: "Connect the dashboard with the employee API.",
        taskDate: "2026-08-21",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Team Meeting",
        taskDescription: "Attend the weekly team meeting and discuss project progress.",
        taskDate: "2026-08-19",
        category: "Meeting"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Code Review",
        taskDescription: "Review the latest pull requests from the development team.",
        taskDate: "2026-08-18",
        category: "Development"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Testing",
        taskDescription: "Test the employee dashboard and report any bugs.",
        taskDate: "2026-08-23",
        category: "Testing"
      }
    ]
  },

  {
    id: 3,
    firstName: "Rohan",
    email: "employee3@example.com",
    password: "123",

    taskCount: {
      active: 3,
      newTask: 2,
      completed: 1,
      failed: 1
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Client Research",
        taskDescription: "Research the client's requirements for the upcoming project.",
        taskDate: "2026-08-20",
        category: "Research"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Prepare Presentation",
        taskDescription: "Create a presentation for the upcoming client meeting.",
        taskDate: "2026-08-22",
        category: "Presentation"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Send Project Update",
        taskDescription: "Send the latest project progress update to the client.",
        taskDate: "2026-08-18",
        category: "Communication"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Budget Review",
        taskDescription: "Review the current project budget and identify discrepancies.",
        taskDate: "2026-08-17",
        category: "Finance"
      },
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Schedule Meeting",
        taskDescription: "Schedule a meeting with the client to discuss project requirements.",
        taskDate: "2026-08-24",
        category: "Meeting"
      }
    ]
  },

  {
    id: 4,
    firstName: "Ananya",
    email: "employee4@example.com",
    password: "123",

    taskCount: {
      active: 3,
      newTask: 1,
      completed: 2,
      failed: 0
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Develop User Profile",
        taskDescription: "Create the user profile page with editable employee information.",
        taskDate: "2026-08-20",
        category: "Development"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Add Form Validation",
        taskDescription: "Add client-side validation to all employee forms.",
        taskDate: "2026-08-21",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Fix CSS Issues",
        taskDescription: "Fix alignment and responsive design issues across the application.",
        taskDate: "2026-08-18",
        category: "Design"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Optimize Images",
        taskDescription: "Compress and optimize images used throughout the website.",
        taskDate: "2026-08-19",
        category: "Optimization"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Write Unit Tests",
        taskDescription: "Write unit tests for the employee profile components.",
        taskDate: "2026-08-23",
        category: "Testing"
      }
    ]
  },

  {
    id: 5,
    firstName: "Vikram",
    email: "employee5@example.com",
    password: "123",

    taskCount: {
      active: 3,
      newTask: 2,
      completed: 1,
      failed: 1
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Create Marketing Plan",
        taskDescription: "Create a marketing plan for the upcoming product launch.",
        taskDate: "2026-08-20",
        category: "Marketing"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Social Media Content",
        taskDescription: "Prepare social media content for the next campaign.",
        taskDate: "2026-08-21",
        category: "Marketing"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Competitor Analysis",
        taskDescription: "Analyze competitors and summarize their latest strategies.",
        taskDate: "2026-08-18",
        category: "Research"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Email Campaign",
        taskDescription: "Prepare and send the first draft of the customer email campaign.",
        taskDate: "2026-08-17",
        category: "Marketing"
      },
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Product Research",
        taskDescription: "Research customer feedback and identify potential product improvements.",
        taskDate: "2026-08-24",
        category: "Research"
      }
    ]
  }
];

const admin = [
  {
    id: 100,
    firstName: "Rajesh",
    email: "admin@example.com",
    password: "123"
  }
];


export const setLocalStorage = () =>{
  localStorage.setItem('employees', JSON.stringify(employees))
  localStorage.setItem('admin', JSON.stringify(admin))
}

export const getLocalStorage = () =>{
 const employees = JSON.parse(localStorage.getItem('employees'))
 const admin = JSON.parse(localStorage.getItem('admin'))
 return {employees, admin} 
}