'use client';

export default function AdminSchema() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-white dark:from-gray-900 dark:via-blue-900 dark:to-gray-900">
      {/* Animated Background Pattern */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-blue-200/20 dark:bg-blue-800/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-teal-200/20 dark:bg-teal-800/20 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-purple-200/20 dark:bg-purple-800/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-4">
            Appwrite Schema Setup
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Set up your Appwrite database with all required collections, attributes, indexes, and permissions
          </p>
        </div>

        {/* Setup Instructions */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
            <i className="fa-solid fa-book-open mr-3 text-blue-600"></i>
            Setup Instructions
          </h2>
          
          <ol className="space-y-4 text-gray-700 dark:text-gray-300">
            <li className="flex items-start">
              <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold mr-4">1</span>
              <div>
                <strong className="text-gray-900 dark:text-white">Configure .env.local:</strong>
                <p className="mt-1">Make sure your <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">.env.local</code> file has these variables:</p>
                <div className="mt-2 bg-gray-100 dark:bg-gray-700 p-4 rounded-xl font-mono text-sm">
                  <p>APPWRITE_PROJECT_ID=your-project-id</p>
                  <p>APPWRITE_API_KEY=your-api-key</p>
                  <p>APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1</p>
                  <p>APPWRITE_DATABASE_ID=6a0dca81001dd4ef1fe3</p>
                </div>
              </div>
            </li>
            <li className="flex items-start">
              <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold mr-4">2</span>
              <div>
                <strong className="text-gray-900 dark:text-white">Run the Setup Script:</strong>
                <p className="mt-1">Open your terminal and run:</p>
                <div className="mt-2 bg-gray-100 dark:bg-gray-700 p-4 rounded-xl font-mono text-sm">
                  <p>node appwrite-setup.js</p>
                </div>
              </div>
            </li>
            <li className="flex items-start">
              <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold mr-4">3</span>
              <div>
                <strong className="text-gray-900 dark:text-white">Verify Setup:</strong>
                <p className="mt-1">Check your Appwrite Cloud Console to confirm all collections are created!</p>
              </div>
            </li>
          </ol>
        </div>

        {/* Collections List */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
            <i className="fa-solid fa-database mr-3 text-teal-600"></i>
            Collections & Attributes
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Users */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30 rounded-2xl p-6 border border-blue-200/50 dark:border-blue-700/50">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white mr-4">
                  <i className="fa-solid fa-users text-xl"></i>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white">Users</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">User profiles</p>
                </div>
              </div>
              <ul className="text-sm text-gray-700 dark:text-gray-300 space-y-1">
                <li><i className="fa-solid fa-check mr-2 text-blue-600"></i>email, username, firstName, lastName</li>
                <li><i className="fa-solid fa-check mr-2 text-blue-600"></i>phone, isVerified</li>
              </ul>
            </div>

            {/* Accounts */}
            <div className="bg-gradient-to-br from-teal-50 to-teal-100 dark:from-teal-900/30 dark:to-teal-800/30 rounded-2xl p-6 border border-teal-200/50 dark:border-teal-700/50">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-teal-600 rounded-2xl flex items-center justify-center text-white mr-4">
                  <i className="fa-solid fa-wallet text-xl"></i>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white">Accounts</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Bank accounts</p>
                </div>
              </div>
              <ul className="text-sm text-gray-700 dark:text-gray-300 space-y-1">
                <li><i className="fa-solid fa-check mr-2 text-teal-600"></i>userId, accountNumber, type</li>
                <li><i className="fa-solid fa-check mr-2 text-teal-600"></i>currency, balance, status</li>
              </ul>
            </div>

            {/* Transactions */}
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/30 dark:to-purple-800/30 rounded-2xl p-6 border border-purple-200/50 dark:border-purple-700/50">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-purple-600 rounded-2xl flex items-center justify-center text-white mr-4">
                  <i className="fa-solid fa-exchange-alt text-xl"></i>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white">Transactions</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Money transfers</p>
                </div>
              </div>
              <ul className="text-sm text-gray-700 dark:text-gray-300 space-y-1">
                <li><i className="fa-solid fa-check mr-2 text-purple-600"></i>fromAccountId, toAccountId, amount</li>
                <li><i className="fa-solid fa-check mr-2 text-purple-600"></i>type, status, description</li>
              </ul>
            </div>

            {/* Cards */}
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/30 dark:to-orange-800/30 rounded-2xl p-6 border border-orange-200/50 dark:border-orange-700/50">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-orange-600 rounded-2xl flex items-center justify-center text-white mr-4">
                  <i className="fa-solid fa-credit-card text-xl"></i>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white">Cards</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Debit/Credit cards</p>
                </div>
              </div>
              <ul className="text-sm text-gray-700 dark:text-gray-300 space-y-1">
                <li><i className="fa-solid fa-check mr-2 text-orange-600"></i>userId, accountId, cardNumber</li>
                <li><i className="fa-solid fa-check mr-2 text-orange-600"></i>expiryDate, cvv, type</li>
              </ul>
            </div>

            {/* Alerts */}
            <div className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/30 dark:to-red-800/30 rounded-2xl p-6 border border-red-200/50 dark:border-red-700/50">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-red-600 rounded-2xl flex items-center justify-center text-white mr-4">
                  <i className="fa-solid fa-bell text-xl"></i>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white">Alerts</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Notifications</p>
                </div>
              </div>
              <ul className="text-sm text-gray-700 dark:text-gray-300 space-y-1">
                <li><i className="fa-solid fa-check mr-2 text-red-600"></i>userId, type, message</li>
                <li><i className="fa-solid fa-check mr-2 text-red-600"></i>isRead</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-4 justify-center">
          <a href="/admin" className="px-8 py-4 bg-gray-600 hover:bg-gray-700 text-white font-bold rounded-2xl transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center">
            <i className="fa-solid fa-arrow-left mr-3"></i>
            Back to Dashboard
          </a>
          <a href="https://cloud.appwrite.io" target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-gradient-to-r from-blue-600 via-teal-600 to-blue-600 hover:from-blue-700 hover:via-teal-700 hover:to-blue-700 text-white font-bold rounded-2xl transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center">
            <i className="fa-solid fa-external-link-alt mr-3"></i>
            Open Appwrite Console
          </a>
        </div>
      </div>
    </div>
  );
}
