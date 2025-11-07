import { useState } from 'react';
import { teamMembers, projects } from '../data/dummyData';

const Team = () => {
  const [selectedMember, setSelectedMember] = useState(teamMembers[0]);
  const [searchTerm, setSearchTerm] = useState('');

  const getRoleBadgeColor = (role) => {
    if (role.includes('Developer') || role.includes('Lead')) return 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400';
    if (role.includes('Designer')) return 'bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-400';
    if (role.includes('QA')) return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400';
    return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
  };

  const getRoleIcon = (role) => {
    if (role.includes('Developer') || role.includes('Lead')) return 'code';
    if (role.includes('Designer')) return 'palette';
    if (role.includes('QA')) return 'bug_report';
    return 'person';
  };

  const filteredMembers = teamMembers.filter(member =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const memberProjects = projects.filter(p => p.teamMembers.includes(selectedMember.id));

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Team Management</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Manage your team members and assignments</p>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-lg hover:bg-primary/90 shadow-sm hover:shadow-md transition-all">
          <span className="material-symbols-outlined text-xl">person_add</span>
          <span className="font-medium">Add Member</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl">
          search
        </span>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-12 pr-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
          placeholder="Search by name, email, or role..."
        />
      </div>

      {/* Team Grid with Detail Panel */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Team Members Grid */}
        <div className="xl:col-span-2 space-y-4">
          {filteredMembers.map((member) => (
            <div
              key={member.id}
              onClick={() => setSelectedMember(member)}
              className={`group bg-white dark:bg-gray-800 rounded-2xl border-2 p-6 cursor-pointer transition-all duration-300 ${
                selectedMember.id === member.id
                  ? 'border-primary shadow-lg shadow-primary/20'
                  : 'border-gray-200 dark:border-gray-700 hover:border-primary/50 hover:shadow-lg'
              }`}
            >
              <div className="flex items-start gap-4">
                {/* Avatar */}
                <div className="relative">
                  <img
                    src={member.avatar}
                    alt={`${member.name} avatar`}
                    className="w-16 h-16 rounded-xl object-cover ring-2 ring-gray-100 dark:ring-gray-700"
                  />
                  <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-white dark:border-gray-800 ${
                    member.status === 'Active' ? 'bg-green-500' : 'bg-gray-400'
                  }`}></div>
                </div>

                {/* Member Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1 group-hover:text-primary transition-colors">
                        {member.name}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{member.email}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full ${getRoleBadgeColor(member.role)}`}>
                      <span className="material-symbols-outlined text-sm">{getRoleIcon(member.role)}</span>
                      {member.role}
                    </span>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2 text-sm">
                      <span className="material-symbols-outlined text-lg text-gray-400">folder</span>
                      <span className="text-gray-600 dark:text-gray-400">
                        <span className="font-semibold text-gray-900 dark:text-white">{member.projects.length}</span> Projects
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <span className="material-symbols-outlined text-lg text-gray-400">task</span>
                      <span className="text-gray-600 dark:text-gray-400">
                        <span className="font-semibold text-gray-900 dark:text-white">{member.tasksActive}</span> Active
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <span className="material-symbols-outlined text-lg text-green-500">check_circle</span>
                      <span className="text-gray-600 dark:text-gray-400">
                        <span className="font-semibold text-gray-900 dark:text-white">{member.tasksCompleted}</span> Done
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Member Details Panel */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 self-start sticky top-8">
          <div className="text-center mb-6">
            <img
              src={selectedMember.avatar}
              alt={`${selectedMember.name} avatar`}
              className="w-24 h-24 rounded-2xl mx-auto mb-4 ring-4 ring-primary/20"
            />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
              {selectedMember.name}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{selectedMember.email}</p>
            <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full ${getRoleBadgeColor(selectedMember.role)}`}>
              <span className="material-symbols-outlined text-sm">{getRoleIcon(selectedMember.role)}</span>
              {selectedMember.role}
            </span>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-gray-200 dark:border-gray-700">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-1">{selectedMember.tasksCompleted}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">Completed</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-500 mb-1">{selectedMember.tasksActive}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">In Progress</div>
            </div>
          </div>

          {/* Assigned Projects */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
              <span className="material-symbols-outlined text-lg">folder</span>
              Assigned Projects
            </h4>
            <div className="space-y-2">
              {memberProjects.map((project) => (
                <div key={project.id} className="p-3 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-700">
                  <div className="font-medium text-gray-900 dark:text-white text-sm mb-1">
                    {project.name}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      Due: {new Date(project.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                    <div className="flex items-center gap-1">
                      <div className="w-16 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: `${project.progress}%` }}></div>
                      </div>
                      <span className="text-xs font-medium text-gray-600 dark:text-gray-400">{project.progress}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="mt-6 flex gap-2">
            <button className="flex-1 px-4 py-2.5 bg-primary text-white rounded-lg hover:bg-primary/90 font-medium transition-all">
              Edit Profile
            </button>
            <button className="px-4 py-2.5 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all">
              <span className="material-symbols-outlined">mail</span>
            </button>
          </div>
        </div>
      </div>

      {/* Empty State */}
      {filteredMembers.length === 0 && (
        <div className="text-center py-16">
          <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="material-symbols-outlined text-5xl text-gray-400">group_off</span>
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No team members found</h3>
          <p className="text-gray-500 dark:text-gray-400">Try adjusting your search or add a new member</p>
        </div>
      )}
    </div>
  );
};

export default Team;
