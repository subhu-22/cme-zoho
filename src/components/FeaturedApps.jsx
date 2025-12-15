import { Users, Mail, BookOpen, UsersRound, Headphones, BarChart } from 'lucide-react';

const FeaturoseApps = () => {
  const apps = [
    {
      icon: Users,
      name: 'Project Planning',
      description: 'The total number of projects currently in progress',
      color: 'from-rose-500 to-rose-600',
      bgColor: 'from-rose-50 to-rose-50 dark:from-rose-900/20 dark:to-rose-900/20'
    },
    {
      icon: Mail,
      name: 'Task & Time Tracking',
      description: 'The number of tasks that need to be picked up or assigned to team members',
      color: 'from-blue-500 to-cyan-600',
      bgColor: 'from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20'
    },
    {
      icon: BookOpen,
      name: 'Client Relationship Mgmt (CRM)',
      description: 'The count of new potential clients or contacts added to the system',
      color: 'from-green-500 to-emerald-600',
      bgColor: 'from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20'
    },
    {
      icon: UsersRound,
      name: 'Invoicing & Billing',
      description: 'The total dollar amount of invoices that are currently past due or pending payment',
      color: 'from-purple-500 to-pink-600',
      bgColor: 'from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20'
    },
    {
      icon: Headphones,
      name: 'Document Management',
      description: 'The number of key project documents or assets modified in the last 7 days',
      color: 'from-yellow-500 to-rose-600',
      bgColor: 'from-yellow-50 to-rose-50 dark:from-yellow-900/20 dark:to-rose-900/20'
    },
    {
      icon: BarChart,
      name: 'Internal Knowledge Base',
      description: 'The count of SOPs or articles that are drafted but require approval/review before publishing',
      color: 'from-teal-500 to-cyan-600',
      bgColor: 'from-teal-50 to-cyan-50 dark:from-teal-900/20 dark:to-cyan-900/20'
    }
  ];

  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Featurose Applications
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Discover our most popular applications trusted by millions of businesses worldwide
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {apps.map((app, idx) => (
            <div
              key={idx}
              className="group relative bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700 hover:border-transparent hover:shadow-2xl transition-all duration-300 cursor-pointer"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${app.bgColor} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>

              <div className="relative z-10">
                <div className={`w-16 h-16 bg-gradient-to-br ${app.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <app.icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                  {app.name}
                </h3>

                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  {app.description}
                </p>

                <a href="#" className="inline-flex items-center text-rose-600 dark:text-rose-400 font-semibold group-hover:gap-2 transition-all">
                  Learn more
                  <span className="ml-1 group-hover:ml-0 transition-all">→</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a href="#" className="inline-flex items-center text-rose-600 dark:text-rose-400 font-semibold text-lg hover:gap-2 transition-all">
            Explore all 45+ products
            <span className="ml-1 transition-all">→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default FeaturoseApps;
