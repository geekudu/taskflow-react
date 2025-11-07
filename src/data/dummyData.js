// Clients Data
export const clients = [
  {
    id: 1,
    companyName: "Innovate LLC",
    contact: "Alice Johnson",
    email: "alice.j@innovate.com",
    gstin: "29ABCDE1234F1Z5",
    phone: "+1 234 567 8901"
  },
  {
    id: 2,
    companyName: "Quantum Solutions",
    contact: "Bob Williams",
    email: "bob.w@quantum.com",
    gstin: "27FGHIJ6789K2Z4",
    phone: "+1 234 567 8902"
  },
  {
    id: 3,
    companyName: "Stellar Services",
    contact: "Charlie Brown",
    email: "charlie.b@stellar.com",
    gstin: "36LMNOP1234Q3Z2",
    phone: "+1 234 567 8903"
  },
  {
    id: 4,
    companyName: "Apex Innovations",
    contact: "David Miller",
    email: "david.m@apex.com",
    gstin: "22RSTUV5678W4Z9",
    phone: "+1 234 567 8904"
  },
  {
    id: 5,
    companyName: "Synergy Systems",
    contact: "Eve Davis",
    email: "eve.d@synergy.com",
    gstin: "33XYZAB4321C5Z7",
    phone: "+1 234 567 8905"
  }
];

// Projects Data
export const projects = [
  {
    id: 1,
    name: "Website Redesign",
    description: "Complete redesign of company website with modern UI/UX",
    clientId: 1,
    clientName: "Creative Inc.",
    status: "In Progress",
    stage: "Development",
    progress: 66,
    dueDate: "2023-12-31",
    startDate: "2023-10-01",
    totalValue: 15000,
    teamMembers: [1, 2, 3]
  },
  {
    id: 2,
    name: "Mobile App Dev",
    description: "Native mobile application for iOS and Android",
    clientId: 2,
    clientName: "Innovate LLC",
    status: "On Hold",
    stage: "Planning",
    progress: 25,
    dueDate: "2024-01-15",
    startDate: "2023-11-01",
    totalValue: 50000,
    teamMembers: [2, 4]
  },
  {
    id: 3,
    name: "API Integration",
    description: "Third-party API integration for payment processing",
    clientId: 3,
    clientName: "Data Systems",
    status: "Completed",
    stage: "Completed",
    progress: 100,
    dueDate: "2023-11-30",
    startDate: "2023-09-15",
    totalValue: 8000,
    teamMembers: [1, 2]
  },
  {
    id: 4,
    name: "Cloud Migration",
    description: "Migrating on-premise infrastructure to AWS",
    clientId: 4,
    clientName: "Tech Solutions",
    status: "In Progress",
    stage: "Development",
    progress: 45,
    dueDate: "2024-02-28",
    startDate: "2023-10-15",
    totalValue: 30000,
    teamMembers: [1, 2, 3, 4]
  }
];

// Tasks Data
export const tasks = [
  {
    id: 1,
    title: "Finalize UI mockups",
    projectId: 1,
    projectName: "Website Redesign",
    status: "todo",
    assigneeId: 3,
    dueDate: "2023-11-05",
    priority: "high",
    isOverdue: true,
    description: "Complete final design mockups for homepage"
  },
  {
    id: 2,
    title: "Deploy staging server",
    projectId: 2,
    projectName: "Mobile App Dev",
    status: "todo",
    assigneeId: 2,
    dueDate: "2023-11-15",
    priority: "medium",
    isOverdue: false,
    description: "Set up staging environment for testing"
  },
  {
    id: 3,
    title: "Client feedback session",
    projectId: 4,
    projectName: "Cloud Migration",
    status: "inprogress",
    assigneeId: 1,
    dueDate: "2023-11-20",
    priority: "medium",
    isOverdue: false,
    description: "Conduct feedback session with client stakeholders"
  },
  {
    id: 4,
    title: "Submit final invoice",
    projectId: 3,
    projectName: "API Integration",
    status: "done",
    assigneeId: 1,
    dueDate: "2023-11-25",
    priority: "low",
    isOverdue: false,
    description: "Generate and send final project invoice"
  },
  {
    id: 5,
    title: "Setup staging environment",
    projectId: 4,
    projectName: "Cloud Migration",
    status: "todo",
    assigneeId: 2,
    dueDate: "2024-08-15",
    priority: "high",
    isOverdue: false,
    description: "Configure AWS staging environment"
  },
  {
    id: 6,
    title: "Finalize database schema",
    projectId: 4,
    projectName: "Cloud Migration",
    status: "todo",
    assigneeId: 3,
    dueDate: "2024-07-30",
    priority: "high",
    isOverdue: true,
    description: "Complete database design and schema"
  },
  {
    id: 7,
    title: "Develop user authentication module",
    projectId: 4,
    projectName: "Cloud Migration",
    status: "inprogress",
    assigneeId: 1,
    dueDate: "2024-08-10",
    priority: "high",
    isOverdue: false,
    description: "Build authentication and authorization system"
  },
  {
    id: 8,
    title: "API endpoint integration",
    projectId: 4,
    projectName: "Cloud Migration",
    status: "inprogress",
    assigneeId: 1,
    dueDate: "2024-08-20",
    priority: "medium",
    isOverdue: false,
    description: "Integrate backend API endpoints"
  },
  {
    id: 9,
    title: "Initial project discovery session",
    projectId: 4,
    projectName: "Cloud Migration",
    status: "done",
    assigneeId: 3,
    dueDate: "2024-07-15",
    priority: "medium",
    isOverdue: false,
    description: "Conduct initial discovery and requirements gathering"
  }
];

// Invoices Data
export const invoices = [
  {
    id: 1,
    invoiceNumber: "INV-00123",
    clientName: "Innovatech Corp",
    projectName: "Website Redesign",
    issueDate: "2023-10-15",
    dueDate: "2023-11-14",
    amount: 2500,
    status: "Paid"
  },
  {
    id: 2,
    invoiceNumber: "INV-00124",
    clientName: "Quantum Solutions",
    projectName: "API Development",
    issueDate: "2023-10-20",
    dueDate: "2023-11-19",
    amount: 1800,
    status: "Pending"
  },
  {
    id: 3,
    invoiceNumber: "INV-00121",
    clientName: "Apex Industries",
    projectName: "Cloud Migration",
    issueDate: "2023-09-01",
    dueDate: "2023-10-01",
    amount: 3200,
    status: "Overdue"
  },
  {
    id: 4,
    invoiceNumber: "INV-00120",
    clientName: "Starlight Media",
    projectName: "Mobile App",
    issueDate: "2023-10-25",
    dueDate: "2023-11-24",
    amount: 5000,
    status: "Paid"
  },
  {
    id: 5,
    invoiceNumber: "INV-00119",
    clientName: "Nexus Systems",
    projectName: "IT Consulting",
    issueDate: "2023-10-28",
    dueDate: "2023-11-27",
    amount: 1200,
    status: "Pending"
  }
];

// Team Members Data
export const teamMembers = [
  {
    id: 1,
    name: "Elena Petrova",
    email: "elena.petrova@taskflow.com",
    role: "Lead Developer",
    status: "Active",
    avatar: "https://i.pravatar.cc/150?img=1",
    projects: [1, 3, 4],
    tasksCompleted: 45,
    tasksActive: 3
  },
  {
    id: 2,
    name: "Marco Polo",
    email: "marco.polo@taskflow.com",
    role: "UX Designer",
    status: "Active",
    avatar: "https://i.pravatar.cc/150?img=2",
    projects: [1, 2, 4],
    tasksCompleted: 32,
    tasksActive: 2
  },
  {
    id: 3,
    name: "Ada Lovelace",
    email: "ada.lovelace@taskflow.com",
    role: "QA Engineer",
    status: "Active",
    avatar: "https://i.pravatar.cc/150?img=3",
    projects: [1, 4],
    tasksCompleted: 28,
    tasksActive: 4
  },
  {
    id: 4,
    name: "John Doe",
    email: "john.doe@taskflow.com",
    role: "Backend Developer",
    status: "Active",
    avatar: "https://i.pravatar.cc/150?img=4",
    projects: [2, 4],
    tasksCompleted: 38,
    tasksActive: 2
  },
  {
    id: 5,
    name: "Jane Smith",
    email: "jane.smith@taskflow.com",
    role: "Frontend Developer",
    status: "Active",
    avatar: "https://i.pravatar.cc/150?img=5",
    projects: [1],
    tasksCompleted: 25,
    tasksActive: 1
  }
];

// Payment Milestones
export const paymentMilestones = [
  {
    id: 1,
    projectId: 4,
    name: "Milestone 1: Project Kickoff",
    amount: 2500,
    dueDate: "2024-07-01",
    status: "Paid"
  },
  {
    id: 2,
    projectId: 4,
    name: "Milestone 2: Design Phase",
    amount: 5000,
    dueDate: "2024-08-01",
    status: "Pending"
  },
  {
    id: 3,
    projectId: 4,
    name: "Milestone 3: Final Delivery",
    amount: 7500,
    dueDate: "2024-09-15",
    status: "Upcoming"
  }
];

// File Attachments
export const fileAttachments = [
  {
    id: 1,
    projectId: 4,
    name: "Project_Brief_v2.pdf",
    type: "pdf",
    uploadDate: "2024-07-01",
    url: "#"
  },
  {
    id: 2,
    projectId: 4,
    name: "Design_Mockups.zip",
    type: "zip",
    uploadDate: "2024-07-05",
    url: "#"
  },
  {
    id: 3,
    projectId: 4,
    name: "Technical_Specs.docx",
    type: "docx",
    uploadDate: "2024-07-10",
    url: "#"
  }
];

// Dashboard Stats
export const dashboardStats = {
  upcomingPayments: 12400,
  monthlyRevenue: 8500,
  overdueInvoices: 2100,
  activeProjects: 4,
  totalClients: 5,
  teamMembers: 5
};

