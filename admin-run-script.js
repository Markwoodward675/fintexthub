// Admin Run Script for Finexthub
// Appwrite Cloud Free Tier Compatible Schemas

const appwriteSchemas = {
  users: {
    collectionId: 'users',
    name: 'Users',
    attributes: [
      { key: 'email', type: 'email', required: true },
      { key: 'username', type: 'string', required: true, size: 50 },
      { key: 'firstName', type: 'string', required: false, size: 50 },
      { key: 'lastName', type: 'string', required: false, size: 50 },
      { key: 'phone', type: 'string', required: false, size: 20 },
      { key: 'isVerified', type: 'boolean', required: true, default: false }
    ]
  },
  accounts: {
    collectionId: 'accounts',
    name: 'Accounts',
    attributes: [
      { key: 'userId', type: 'string', required: true },
      { key: 'accountNumber', type: 'string', required: true, size: 20 },
      { key: 'type', type: 'string', required: true, size: 20 }, // savings, checking
      { key: 'currency', type: 'string', required: true, size: 3 }, // USD, EUR
      { key: 'balance', type: 'float', required: true, default: 0 },
      { key: 'status', type: 'string', required: true, size: 20, default: 'active' }
    ]
  },
  transactions: {
    collectionId: 'transactions',
    name: 'Transactions',
    attributes: [
      { key: 'fromAccountId', type: 'string', required: false },
      { key: 'toAccountId', type: 'string', required: false },
      { key: 'amount', type: 'float', required: true },
      { key: 'currency', type: 'string', required: true, size: 3 },
      { key: 'type', type: 'string', required: true, size: 20 }, // deposit, withdrawal, transfer
      { key: 'status', type: 'string', required: true, size: 20, default: 'pending' },
      { key: 'description', type: 'string', required: false, size: 255 },
      { key: 'reference', type: 'string', required: false, size: 100 }
    ]
  },
  cards: {
    collectionId: 'cards',
    name: 'Cards',
    attributes: [
      { key: 'userId', type: 'string', required: true },
      { key: 'accountId', type: 'string', required: true },
      { key: 'cardNumber', type: 'string', required: true, size: 16 },
      { key: 'expiryDate', type: 'string', required: true, size: 5 },
      { key: 'cvv', type: 'string', required: true, size: 3 },
      { key: 'status', type: 'string', required: true, size: 20, default: 'active' },
      { key: 'type', type: 'string', required: true, size: 20 } // debit, credit
    ]
  },
  alerts: {
    collectionId: 'alerts',
    name: 'Alerts',
    attributes: [
      { key: 'userId', type: 'string', required: true },
      { key: 'type', type: 'string', required: true, size: 50 },
      { key: 'message', type: 'string', required: true, size: 500 },
      { key: 'isRead', type: 'boolean', required: true, default: false }
    ]
  }
};

console.log('Finexthub Admin Script Loaded');
console.log('Appwrite Cloud Free Tier Compatible Schemas:', JSON.stringify(appwriteSchemas, null, 2));

module.exports = { appwriteSchemas };
