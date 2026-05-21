export default function AdminTransactionsPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Transactions Management</h1>
        <p className="text-gray-600 dark:text-gray-400">View and manage all transactions</p>
      </div>
      
      <div className="relative bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-primary-100 dark:border-primary-800 overflow-hidden p-6">
        <div className="text-center py-12">
          <i className="fa-solid fa-exchange-alt text-6xl text-gray-300 dark:text-gray-600 mb-4"></i>
          <p className="text-gray-600 dark:text-gray-400">No transactions yet</p>
        </div>
      </div>
    </div>
  );
}
