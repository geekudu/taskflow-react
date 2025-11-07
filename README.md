# TaskFlow - Project Management SaaS

A lightweight, modern project management and client tracking application built with React, TailwindCSS, and Vite.

## 🚀 Features

- **Dashboard**: Overview of active projects, pending tasks, and financial metrics
- **Project Management**: Create and manage projects with Kanban boards
- **Client Management**: Track clients with detailed information
- **Invoice Tracking**: Monitor payments, pending invoices, and overdue amounts
- **Team Management**: Manage team members and their assignments
- **Client Portal**: Read-only view for clients to track project progress
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Dark Mode Ready**: Built with dark mode support (can be toggled)

## 📋 Prerequisites

- Node.js (v20.18.0 or higher)
- npm (v10.8.2 or higher)

## 🛠️ Installation

1. Navigate to the project directory:
```bash
cd taskflow-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit: `http://localhost:5173`

## 📁 Project Structure

```
taskflow-app/
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── Header.jsx
│   │   ├── Sidebar.jsx
│   │   ├── Layout.jsx
│   │   └── SidebarLayout.jsx
│   ├── pages/            # Page components
│   │   ├── Dashboard.jsx
│   │   ├── Projects.jsx
│   │   ├── ProjectDetail.jsx
│   │   ├── Clients.jsx
│   │   ├── Invoices.jsx
│   │   ├── Team.jsx
│   │   └── ClientPortal.jsx
│   ├── data/             # Dummy data
│   │   └── dummyData.js
│   ├── App.jsx           # Main app component with routing
│   ├── main.jsx          # Entry point
│   └── index.css         # Global styles
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

## 🎨 Tech Stack

- **React 18** - UI library
- **React Router DOM** - Client-side routing
- **TailwindCSS** - Utility-first CSS framework
- **Vite** - Fast build tool and dev server
- **Material Symbols** - Icon library

## 📝 Available Routes

- `/` - Dashboard
- `/projects` - Projects listing
- `/projects/:id` - Project detail with Kanban board
- `/clients` - Client management
- `/invoices` - Invoice tracking
- `/team` - Team management
- `/client-portal` - Client portal (read-only)

## 🔧 Build for Production

```bash
npm run build
```

This will create an optimized production build in the `dist` folder.

## 🎯 Key Features by Page

### Dashboard
- Financial metrics cards (Upcoming Payments, Monthly Revenue, Overdue Invoices)
- Active projects table
- Pending tasks list

### Projects
- Project cards with progress tracking
- Status indicators
- Client and due date information

### Project Detail
- Kanban board (To Do, In Progress, Done)
- Team member assignments
- Payment milestones
- File attachments
- Progress tracking

### Clients
- Client listing with search
- Contact information
- GSTIN tracking
- Pagination

### Invoices
- Payment statistics
- Invoice table with filtering
- Status tracking (Paid, Pending, Overdue)
- Search functionality

### Team
- Team member listing
- Member detail sidebar
- Project assignments
- Task statistics

### Client Portal
- Read-only project view
- Milestone tracking
- Invoice downloads
- Progress visualization

## 🔮 Future Enhancements

- API integration with Django REST backend
- Real-time updates
- File upload functionality
- Advanced filtering and sorting
- User authentication
- Dark mode toggle
- Email notifications
- PDF invoice generation
- Time tracking
- Analytics and reporting

## 📄 License

This project is part of the TaskFlow SaaS application developed by SPRDH Solutions Pvt Ltd.

## 🤝 Contributing

This is a demo application with dummy data. For production use, integrate with a backend API.

## 📞 Support

For questions or support, contact: SPRDH Solutions Pvt Ltd
