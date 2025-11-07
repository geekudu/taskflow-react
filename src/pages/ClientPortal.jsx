import { projects, invoices, paymentMilestones } from '../data/dummyData';

const ClientPortal = () => {
  // For demo purposes, we'll show the first project
  const project = projects[0];
  const projectInvoices = invoices.filter(inv => inv.projectName === project.name).slice(0, 3);
  const projectMilestones = paymentMilestones.filter(m => m.projectId === project.id);

  const getMilestoneIcon = (status) => {
    if (status === 'Paid') return { icon: 'check_circle', color: 'text-green-500' };
    if (status === 'Pending') return { icon: 'radio_button_unchecked', color: 'text-primary' };
    return { icon: 'radio_button_unchecked', color: 'text-gray-400' };
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark">
      <div className="flex flex-grow flex-col">
        <div className="px-4 md:px-10 lg:px-40 flex flex-1 justify-center py-5">
          <div className="flex flex-col max-w-[960px] flex-1">
            {/* Header */}
            <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-gray-200 dark:border-gray-700 px-4 sm:px-10 py-3">
              <div className="flex items-center gap-4 text-gray-900 dark:text-white">
                <span className="material-symbols-outlined text-primary text-3xl">task_alt</span>
                <h2 className="text-lg font-bold leading-tight tracking-[-0.015em]">TaskFlow</h2>
              </div>
              <div className="flex items-center justify-center rounded-lg bg-gray-200 dark:bg-gray-700 h-10 px-4">
                <span className="truncate text-sm font-bold text-gray-900 dark:text-white">
                  Acme Inc. Portal
                </span>
              </div>
            </header>

            {/* Main Content */}
            <main className="flex-grow pt-8">
              {/* Project Overview Card */}
              <div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md mb-8">
                <div className="flex flex-wrap justify-between gap-3 mb-4">
                  <div className="flex min-w-72 flex-col gap-2">
                    <p className="text-4xl font-black leading-tight tracking-[-0.033em] text-gray-900 dark:text-white">
                      {project.name}
                    </p>
                    <p className="text-base font-normal leading-normal text-gray-600 dark:text-gray-400">
                      Here is a summary of your project with us.
                    </p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="flex flex-col gap-3">
                  <div className="flex justify-between gap-6">
                    <p className="text-base font-medium leading-normal text-gray-900 dark:text-white">
                      {project.stage}
                    </p>
                    <p className="text-sm font-bold leading-normal text-primary">{project.progress}%</p>
                  </div>
                  <div className="rounded-full bg-gray-200 dark:bg-gray-700">
                    <div 
                      className="h-2 rounded-full bg-primary" 
                      style={{ width: `${project.progress}%` }}
                    ></div>
                  </div>
                  <p className="text-sm font-normal leading-normal text-gray-600 dark:text-gray-400">
                    Updated 2 days ago
                  </p>
                </div>
              </div>

              {/* Two Column Layout */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Key Milestones */}
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                  <h2 className="text-xl font-bold leading-tight tracking-[-0.015em] mb-4 text-gray-900 dark:text-white">
                    Key Milestones
                  </h2>
                  <div className="grid grid-cols-[auto_1fr] gap-x-4">
                    {projectMilestones.map((milestone, index) => {
                      const { icon, color } = getMilestoneIcon(milestone.status);
                      const isLast = index === projectMilestones.length - 1;
                      
                      return (
                        <div key={milestone.id} className="contents">
                          <div className="flex flex-col items-center gap-1 pt-1.5">
                            <span className={`material-symbols-outlined ${color} text-2xl`}>
                              {icon}
                            </span>
                            {!isLast && <div className="w-px grow bg-gray-200 dark:bg-gray-700"></div>}
                          </div>
                          <div className={`flex flex-1 flex-col ${!isLast ? 'pb-6' : 'pb-2'}`}>
                            <p className="text-base font-medium leading-normal text-gray-900 dark:text-white">
                              {milestone.name.replace(/Milestone \d+: /, '')}
                            </p>
                            <p className="text-sm font-normal leading-normal text-gray-600 dark:text-gray-400">
                              {new Date(milestone.dueDate).toLocaleDateString('en-US', { 
                                year: 'numeric', 
                                month: 'long', 
                                day: 'numeric' 
                              })}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Invoices */}
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                  <h2 className="text-xl font-bold leading-tight tracking-[-0.015em] mb-4 text-gray-900 dark:text-white">
                    Invoices
                  </h2>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="border-b border-gray-200 dark:border-gray-700">
                          <th className="py-2 px-3 text-sm font-semibold text-gray-600 dark:text-gray-300">
                            Invoice #
                          </th>
                          <th className="py-2 px-3 text-sm font-semibold text-gray-600 dark:text-gray-300">
                            Date
                          </th>
                          <th className="py-2 px-3 text-sm font-semibold text-gray-600 dark:text-gray-300">
                            Amount
                          </th>
                          <th className="py-2 px-3 text-sm font-semibold text-gray-600 dark:text-gray-300"></th>
                        </tr>
                      </thead>
                      <tbody>
                        {projectInvoices.map((invoice) => (
                          <tr key={invoice.id} className="border-b border-gray-200 dark:border-gray-700">
                            <td className="py-3 px-3 text-sm text-gray-900 dark:text-white">
                              {invoice.invoiceNumber}
                            </td>
                            <td className="py-3 px-3 text-sm text-gray-600 dark:text-gray-400">
                              {new Date(invoice.issueDate).toLocaleDateString('en-US', { 
                                year: 'numeric', 
                                month: 'short', 
                                day: 'numeric' 
                              })}
                            </td>
                            <td className="py-3 px-3 text-sm text-gray-900 dark:text-white">
                              ${invoice.amount.toLocaleString()}.00
                            </td>
                            <td className="py-3 px-3 text-right">
                              <button className="flex items-center justify-center gap-2 rounded-lg h-9 px-3 bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors">
                                <span className="material-symbols-outlined text-base">download</span>
                                <span>Download</span>
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </main>

            {/* Footer */}
            <footer className="text-center py-6 mt-8">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                © 2023 TaskFlow. All Rights Reserved.{' '}
                <a className="text-primary hover:underline" href="#">
                  TaskFlow.com
                </a>
              </p>
            </footer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientPortal;

