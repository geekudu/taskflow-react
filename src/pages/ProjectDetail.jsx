import { useParams, Link } from 'react-router-dom';
import { projects, tasks, teamMembers, paymentMilestones, fileAttachments } from '../data/dummyData';

const ProjectDetail = () => {
  const { id } = useParams();
  const project = projects.find(p => p.id === parseInt(id));
  
  if (!project) {
    return (
      <div className="text-center py-16">
        <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="material-symbols-outlined text-5xl text-gray-400">folder_off</span>
        </div>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Project not found</h3>
        <Link to="/projects" className="text-primary hover:text-primary/80 font-medium">
          ← Back to Projects
        </Link>
      </div>
    );
  }

  const projectTasks = tasks.filter(t => t.projectId === project.id);
  const projectTeam = teamMembers.filter(m => project.teamMembers.includes(m.id));
  const projectMilestones = paymentMilestones.filter(m => m.projectId === project.id);
  const projectFiles = fileAttachments.filter(f => f.projectId === project.id);

  const todoTasks = projectTasks.filter(t => t.status === 'todo');
  const inProgressTasks = projectTasks.filter(t => t.status === 'inprogress');
  const doneTasks = projectTasks.filter(t => t.status === 'done');

  const TaskCard = ({ task }) => {
    const assignee = teamMembers.find(m => m.id === task.assigneeId);
    const priorityColors = {
      high: 'border-l-red-500',
      medium: 'border-l-yellow-500',
      low: 'border-l-blue-500'
    };

    return (
      <div className={`p-4 bg-white dark:bg-gray-800 rounded-xl border-l-4 ${priorityColors[task.priority]} shadow-sm hover:shadow-md transition-all cursor-pointer`}>
        <p className="font-semibold text-gray-900 dark:text-white mb-2 ${task.status === 'done' ? 'line-through opacity-60' : ''}">{task.title}</p>
        <div className="flex items-center justify-between mt-3">
          <span className={`text-xs font-medium ${task.isOverdue ? 'text-red-500' : 'text-gray-500 dark:text-gray-400'}`}>
            {task.dueDate}
          </span>
          {assignee && (
            <img
              src={assignee.avatar}
              alt={assignee.name}
              className="w-6 h-6 rounded-full ring-2 ring-white dark:ring-gray-800"
              title={assignee.name}
            />
          )}
        </div>
      </div>
    );
  };

  const getFileIcon = (type) => {
    const icons = {
      pdf: { icon: 'picture_as_pdf', color: 'text-red-500' },
      zip: { icon: 'folder_zip', color: 'text-gray-500' },
      docx: { icon: 'description', color: 'text-blue-500' }
    };
    return icons[type] || { icon: 'insert_drive_file', color: 'text-gray-500' };
  };

  const getMilestoneStatus = (status) => {
    const configs = {
      'Paid': 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
      'Pending': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
      'Upcoming': 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
    };
    return configs[status] || configs['Upcoming'];
  };

  return (
    <div className="space-y-8">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm">
        <Link to="/projects" className="text-gray-500 dark:text-gray-400 hover:text-primary transition-colors">
          Projects
        </Link>
        <span className="material-symbols-outlined text-gray-400 text-lg">chevron_right</span>
        <span className="text-gray-900 dark:text-white font-medium">{project.name}</span>
      </nav>

      {/* Project Header */}
      <div className="bg-gradient-to-br from-primary to-blue-600 rounded-2xl p-8 text-white shadow-xl shadow-primary/20">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-2">{project.name}</h1>
            <p className="text-white/80">{project.description}</p>
          </div>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-white text-primary rounded-lg hover:bg-white/90 shadow-md font-medium transition-all self-start">
            <span className="material-symbols-outlined text-xl">add_task</span>
            <span>Add Task</span>
          </button>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium">Project Stage: {project.stage}</span>
            <span className="font-bold">{project.progress}% Complete</span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden">
            <div 
              className="bg-white h-3 rounded-full transition-all duration-500 shadow-lg" 
              style={{ width: `${project.progress}%` }}
            ></div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
            <div className="text-2xl font-bold mb-1">{projectTasks.length}</div>
            <div className="text-sm text-white/80">Total Tasks</div>
          </div>
          <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
            <div className="text-2xl font-bold mb-1">{projectTeam.length}</div>
            <div className="text-sm text-white/80">Team Members</div>
          </div>
          <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
            <div className="text-2xl font-bold mb-1">${(project.totalValue / 1000).toFixed(0)}K</div>
            <div className="text-sm text-white/80">Project Value</div>
          </div>
        </div>
      </div>

      {/* Kanban Board */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
          <span className="material-symbols-outlined text-3xl text-primary">view_kanban</span>
          Task Board
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* To Do Column */}
          <div className="bg-gray-100 dark:bg-gray-900/50 rounded-2xl p-4 border-2 border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg text-gray-900 dark:text-white flex items-center gap-2">
                <span className="w-3 h-3 bg-gray-500 rounded-full"></span>
                To Do
              </h3>
              <span className="text-sm font-semibold text-gray-500 dark:text-gray-400 bg-gray-200 dark:bg-gray-700 px-2.5 py-1 rounded-full">
                {todoTasks.length}
              </span>
            </div>
            <div className="space-y-3">
              {todoTasks.map(task => <TaskCard key={task.id} task={task} />)}
            </div>
          </div>

          {/* In Progress Column */}
          <div className="bg-blue-50 dark:bg-blue-900/10 rounded-2xl p-4 border-2 border-blue-200 dark:border-blue-800">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg text-gray-900 dark:text-white flex items-center gap-2">
                <span className="w-3 h-3 bg-blue-500 rounded-full"></span>
                In Progress
              </h3>
              <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/30 px-2.5 py-1 rounded-full">
                {inProgressTasks.length}
              </span>
            </div>
            <div className="space-y-3">
              {inProgressTasks.map(task => <TaskCard key={task.id} task={task} />)}
            </div>
          </div>

          {/* Done Column */}
          <div className="bg-green-50 dark:bg-green-900/10 rounded-2xl p-4 border-2 border-green-200 dark:border-green-800">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg text-gray-900 dark:text-white flex items-center gap-2">
                <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                Done
              </h3>
              <span className="text-sm font-semibold text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30 px-2.5 py-1 rounded-full">
                {doneTasks.length}
              </span>
            </div>
            <div className="space-y-3">
              {doneTasks.map(task => <TaskCard key={task.id} task={task} />)}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Team & Files */}
        <div className="lg:col-span-2 space-y-6">
          {/* Team */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-2xl text-primary">group</span>
              Team Members
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {projectTeam.map((member) => (
                <div key={member.id} className="text-center group">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-16 h-16 rounded-xl mx-auto mb-2 ring-2 ring-gray-100 dark:ring-gray-700 group-hover:ring-primary transition-all"
                  />
                  <p className="font-semibold text-sm text-gray-900 dark:text-white truncate">{member.name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{member.role}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Files */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-2xl text-primary">folder</span>
                Files
              </h3>
              <button className="text-primary hover:text-primary/80 font-medium text-sm flex items-center gap-1">
                <span className="material-symbols-outlined text-lg">add</span>
                Add File
              </button>
            </div>
            <div className="space-y-2">
              {projectFiles.map((file) => {
                const { icon, color } = getFileIcon(file.type);
                return (
                  <div key={file.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all group">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <span className={`material-symbols-outlined ${color} text-2xl`}>{icon}</span>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-900 dark:text-white text-sm truncate">{file.name}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{file.uploadDate}</p>
                      </div>
                    </div>
                    <button className="p-2 text-gray-400 hover:text-primary hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all opacity-0 group-hover:opacity-100">
                      <span className="material-symbols-outlined">download</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Payment Milestones */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <span className="material-symbols-outlined text-2xl text-primary">payments</span>
            Milestones
          </h3>
          <div className="space-y-4">
            {projectMilestones.map((milestone) => (
              <div key={milestone.id} className="p-4 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-md transition-all">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900 dark:text-white text-sm mb-1">
                      {milestone.name.replace(/Milestone \d+: /, '')}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      ${milestone.amount.toLocaleString()}
                    </p>
                  </div>
                  <span className={`text-xs font-semibold py-1 px-2.5 rounded-full ${getMilestoneStatus(milestone.status)}`}>
                    {milestone.status}
                  </span>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">event</span>
                  {new Date(milestone.dueDate).toLocaleDateString('en-US', { 
                    month: 'short', 
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
