// localStorage.clear()
const employee = 
  [
  {
    "id": 1,
    "name": "Ali Khan",
    "email": "employee1@example.com",
    "password": "123",
    "department": "Documentation Department",
    "taskCount": {
      "active": 1,
      "newTask": 1,
      "completed": 2,
      "failed": 0
    },
    "tasks": [
      {
        "taskNumber": 1,
        "title": "Prepare project report",
        "description": "Summarize all major project milestones in a detailed report. Include timelines, challenges faced, and team performance analysis.  ",
        "date": "2025-10-18",
        "category": "Documentation",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      },
      {
        "taskNumber": 2,
        "title": "Update client records",
        "description": "Review the client database to ensure all information is up-to-date and accurate. Cross-check each entry with the latest client communication records.",
        "date": "2025-10-20",
        "category": "Data Entry",
        "active": false,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "taskNumber": 3,
        "title": "Fix login issue",
        "description": "Investigate the authentication error reported by the QA team. Test multiple login scenarios to identify the root cause of the bug.",
        "date": "2025-10-22",
        "category": "Development",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      }
    ]
  },
  {
    "id": 2,
    "name": "Sara Ahmed",
    "email": "employee2@example.com",
    "password": "123",
    "department": "Design Department",
    "taskCount": {
      "active": 1,
      "newTask": 1,
      "completed": 1,
      "failed": 1
    },
    "tasks": [
      {
        "taskNumber": 1,
        "title": "Design homepage layout",
        "description": "Create an engaging homepage layout using Figma or Adobe XD. Focus on a modern and user-friendly interface .",
        "date": "2025-10-19",
        "category": "Design",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "taskNumber": 2,
        "title": "Review UI feedback",
        "description": "Go through user interface feedback from internal testing and client reviews. Identify key pain points and note common user complaints.",
        "date": "2025-10-21",
        "category": "Research",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "taskNumber": 3,
        "title": "Fix image alignment issue",
        "description": "Inspect layout inconsistencies on mobile devices where images overlap text content. Adjust CSS flex and grid properties .",
        "date": "2025-10-23",
        "category": "Bug Fix",
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true
      }
    ]
  },
  {
    "id": 3,
    "name": "Hamza Iqbal",
    "email": "employee3@example.com",
    "password": "123",
    "department": "DevOps Department",
    "taskCount": {
      "active": 1,
      "newTask": 1,
      "completed": 1,
      "failed": 0
    },
    "tasks": [
      {
        "taskNumber": 1,
        "title": "Database backup",
        "description": "Perform a full backup of the production database using secure scripts. Validate the integrity of the backup files to ensure no data loss.",
        "date": "2025-10-18",
        "category": "Maintenance",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      },
      {
        "taskNumber": 2,
        "title": "Server health check",
        "description": "Monitor server CPU, memory, and network usage across all nodes. Identify bottlenecks and optimize processes where necessary. ",
        "date": "2025-10-19",
        "category": "DevOps",
        "active": false,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "taskNumber": 3,
        "title": "Update SSL certificate",
        "description": "Renew the website’s SSL certificate before the expiration date. Test the certificate to ensure proper encryption on all subdomains.  ",
        "date": "2025-10-24",
        "category": "Security",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      }
    ]
  },
  {
    "id": 4,
    "name": "Fatima Noor",
    "email": "employee4@example.com",
    "password": "123",
    "department": "Finance Department",
    "taskCount": {
      "active": 1,
      "newTask": 1,
      "completed": 1,
      "failed": 0
    },
    "tasks": [
      {
        "taskNumber": 1,
        "title": "Team meeting",
        "description": "Organize a department meeting to discuss project deadlines. Prepare an agenda covering task distribution and progress updates.",
        "date": "2025-10-18",
        "category": "Management",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      },
      {
        "taskNumber": 2,
        "title": "Prepare financial report",
        "description": "Gather all quarterly financial data including expenses and revenues. Verify each entry against the accounting system for accuracy. ",
        "date": "2025-10-20",
        "category": "Finance",
        "active": false,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "taskNumber": 3,
        "title": "Submit tax documents",
        "description": "Collect and review all tax-related documents required for submission. Ensure that every form complies with the latest tax regulations. .",
        "date": "2025-10-21",
        "category": "Compliance",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      }
    ]
  },
  {
    "id": 5,
    "name": "Zain Ali",
    "email": "employee5@example.com",
    "password": "123",
    "department": "Development Department",
    "taskCount": {
      "active": 1,
      "newTask": 1,
      "completed": 0,
      "failed": 0
    },
    "tasks": [
      {
        "taskNumber": 1,
        "title": "Conduct code review",
        "description": "Review recent pull requests submitted by team members. Check for coding standards, logic accuracy, and efficiency improvements. ",
        "date": "2025-10-18",
        "category": "Code Review",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      },
      {
        "taskNumber": 2,
        "title": "Optimize database queries",
        "description": "Identify slow-performing SQL queries from the analytics logs. Rewrite or restructure queries to reduce response time. .",
        "date": "2025-10-20",
        "category": "Database Optimization",
        "active": false,
        "newTask": true,
        "completed": false,
        "failed": false
      }
    ]
  }
]
const admin = {
  "id": 1,
  "name": "Admin User",
  "email": "admin@example.com",
  "password": "123",
  "department": "Software Department"
};

export const setLocalStorage= ()=>{
  localStorage.setItem('Employee',JSON.stringify(employee));
    localStorage.setItem('Admin',JSON.stringify(admin));
}

export const getLocalStorage= ()=>{
 const employees= JSON.parse(localStorage.getItem('Employee'))
 const admin =JSON.parse(localStorage.getItem('Admin'))

   return{employees,admin}
 
}
