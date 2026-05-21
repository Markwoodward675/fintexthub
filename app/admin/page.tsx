export default function AdminDashboard() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Admin Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400">Overview of your platform</p>
      </div>

      <div className="relative bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-primary-100 dark:border-primary-800 overflow-hidden mb-8">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-10 -left-10 w-20 h-20 bg-blue-200/20 dark:bg-blue-800/20 rounded-full blur-xl animate-pulse"></div>
        </div>
        <div className="relative p-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
            <i className="fa-solid fa-envelope mr-3 text-blue-600"></i>
            Ethereal Email Preview
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            View all verification emails sent through Ethereal:
          </p>
          <a 
            href="https://ethereal.email/messages" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 via-blue-500 to-blue-600 hover:from-blue-700 hover:via-blue-600 hover:to-blue-700 text-white font-semibold rounded-2xl transition-all duration-300 shadow-lg shadow-blue-600/25 hover:shadow-xl hover:shadow-blue-600/40 hover:-translate-y-0.5 group overflow-hidden"
          >
            <span className="relative z-10 flex items-center">
              <i className="fa-solid fa-external-link-alt mr-2"></i>
              Open Ethereal Inbox
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="relative bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-primary-100 dark:border-primary-800 overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-10 -left-10 w-20 h-20 bg-blue-200/20 dark:bg-blue-800/20 rounded-full blur-xl animate-pulse"></div>
          </div>
          <div className="relative p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                <i className="fa-solid fa-users text-white text-xl"></i>
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">248</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Total Users</div>
          </div>
        </div>

        <div className="relative bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-green-100 dark:border-green-800 overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-10 -left-10 w-20 h-20 bg-green-200/20 dark:bg-green-800/20 rounded-full blur-xl animate-pulse" style={{ animationDelay: "0.5s" }}></div>
          </div>
          <div className="relative p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center">
                <i className="fa-solid fa-wallet text-white text-xl"></i>
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">$1,245,890</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Total Balance</div>
          </div>
        </div>

        <div className="relative bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-purple-100 dark:border-purple-800 overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-10 -left-10 w-20 h-20 bg-purple-200/20 dark:bg-purple-800/20 rounded-full blur-xl animate-pulse" style={{ animationDelay: "1s" }}></div>
          </div>
          <div className="relative p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
                <i className="fa-solid fa-exchange-alt text-white text-xl"></i>
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">1,847</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Transactions</div>
          </div>
        </div>

        <div className="relative bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-orange-100 dark:border-orange-800 overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-10 -left-10 w-20 h-20 bg-orange-200/20 dark:bg-orange-800/20 rounded-full blur-xl animate-pulse" style={{ animationDelay: "1.5s" }}></div>
          </div>
          <div className="relative p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center">
                <i className="fa-solid fa-credit-card text-white text-xl"></i>
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">124</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Active Cards</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="relative bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center">
              <i className="fa-solid fa-users mr-3 text-primary-600"></i>
              Recent Users
            </h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {[
                { name: "John Smith", email: "john@example.com", status: "Active" },
                { name: "Sarah Johnson", email: "sarah@example.com", status: "Active" },
                { name: "Mike Williams", email: "mike@example.com", status: "Pending" },
              ].map((user, index) => (
                <div key={index} className="flex items-center justify-between p-4 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-bold mr-4">
                      {user.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-medium text-gray-900 dark:text-white">{user.name}</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">{user.email}</div>
                    </div>
                  </div>
                  <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                    user.status === "Active" 
                      ? "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400" 
                      : "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400"
                  }`}>
                    {user.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center">
              <i className="fa-solid fa-exchange-alt mr-3 text-purple-600"></i>
              Recent Transactions
            </h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {[
                { from: "John Smith", to: "Sarah Johnson", amount: "$250", type: "Transfer" },
                { from: "Mike Williams", to: "Store", amount: "$89.99", type: "Payment" },
                { from: "Deposit", to: "John Smith", amount: "$1,000", type: "Deposit" },
              ].map((tx, index) => (
                <div key={index} className="flex items-center justify-between p-4 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                  <div className="flex items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white mr-4 ${
                      tx.type === "Transfer" 
                        ? "bg-gradient-to-br from-blue-500 to-blue-600" 
                        : tx.type === "Payment" 
                        ? "bg-gradient-to-br from-purple-500 to-purple-600"
                        : "bg-gradient-to-br from-green-500 to-green-600"
                    }`}>
                      <i className={`fa-solid ${
                        tx.type === "Transfer" ? "fa-exchange-alt" : tx.type === "Payment" ? "fa-shopping-cart" : "fa-download"
                      }`}></i>
                    </div>
                    <div>
                      <div className="font-medium text-gray-900 dark:text-white">{tx.from} → {tx.to}</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">{tx.type}</div>
                    </div>
                  </div>
                  <div className="font-bold text-gray-900 dark:text-white">{tx.amount}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
