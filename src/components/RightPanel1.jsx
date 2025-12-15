// RightPanel1.jsx
const RightPanel1 = () => (
    <div className="relative">
            <div className="relative z-10 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 border border-gray-200 dark:border-gray-700">
              <div className="space-y-6">
                <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-rose-50 to-rose-50 dark:from-rose-900/20 dark:to-rose-900/20 rounded-lg">
                  <div className="w-12 h-12 bg-rose-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                    P
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-white">Projects</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Project Management</div>
                  </div>
                </div>

                <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-lg">
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                    C
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-white">Contents</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Content Management</div>
                  </div>
                </div>

                <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-lg">
                  <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                    C
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-white">Clients</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Client Management</div>
                  </div>
                </div>

                <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg">
                  <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                    R
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-white">Reports</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Report Management</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -top-4 -right-4 w-72 h-72 bg-rose-200 dark:bg-rose-900/20 rounded-full blur-3xl opacity-50"></div>
            <div className="absolute -bottom-4 -left-4 w-72 h-72 bg-rose-200 dark:bg-rose-900/20 rounded-full blur-3xl opacity-50"></div>
          </div>
);
export default RightPanel1;