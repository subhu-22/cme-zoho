import { Building2, Globe2, Award, TrendingUp } from 'lucide-react';

const Stats = () => {
  const stats = [
    {
      icon: Building2,
      value: '700,000+',
      label: 'Organizations',
      color: 'from-rose-500 to-rose-600'
    },
    {
      icon: Globe2,
      value: '180+',
      label: 'Countries',
      color: 'from-blue-500 to-cyan-600'
    },
    {
      icon: Award,
      value: '25+ Years',
      label: 'Of Excellence',
      color: 'from-green-500 to-emerald-600'
    },
    {
      icon: TrendingUp,
      value: '100M+',
      label: 'Users Worldwide',
      color: 'from-purple-500 to-pink-600'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Trusted Globally
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Join millions of users who trust Zoho every day
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-gray-800 rounded-2xl p-8 text-center border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center mx-auto mb-6`}>
                <stat.icon className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                {stat.value}
              </div>
              <div className="text-gray-600 dark:text-gray-400 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-br from-rose-600 to-rose-600 rounded-2xl p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">
            Ready to transform your business?
          </h3>
          <p className="text-xl mb-8 opacity-90">
            Get started with Zoho today and experience the difference
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#" className="bg-white text-rose-600 px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-xl transition-all hover:scale-105">
              Start Free Trial
            </a>
            <a href="#" className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-rose-600 transition-all">
              Contact Sales
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
