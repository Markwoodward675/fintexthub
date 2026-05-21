const { Client, Databases, ID } = require('node-appwrite');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env.local') });

async function setupAppwrite() {
  const client = new Client();
  
  client
    .setEndpoint(process.env.APPWRITE_ENDPOINT || 'https://cloud.appwrite.io/v1')
    .setProject(process.env.APPWRITE_PROJECT_ID)
    .setKey(process.env.APPWRITE_API_KEY);

  const databases = new Databases(client);
  const DATABASE_ID = process.env.APPWRITE_DATABASE_ID || 'finexthub-db';

  console.log('Using database:', DATABASE_ID);

  const collections = [
    {
      id: 'verification_codes',
      name: 'Verification Codes',
      permissions: [
        'read("any")',
        'create("any")',
        'update("any")',
        'delete("any")'
      ],
      attributes: [
        { key: 'email', type: 'string', required: true, size: 255 },
        { key: 'code', type: 'string', required: true, size: 10 },
        { key: 'expiresAt', type: 'string', required: true, size: 50 },
        { key: 'used', type: 'boolean', required: false, default: false }
      ],
      indexes: [
        { key: 'email', type: 'key', attributes: ['email'] },
        { key: 'email_code', type: 'key', attributes: ['email', 'code'] }
      ]
    },
    {
      id: 'users',
      name: 'Users',
      permissions: [
        'read("any")',
        'create("any")',
        'update("any")',
        'delete("any")'
      ],
      attributes: [
        { key: 'email', type: 'string', required: true, size: 255 },
        { key: 'username', type: 'string', required: true, size: 255 },
        { key: 'firstName', type: 'string', required: true, size: 100 },
        { key: 'lastName', type: 'string', required: true, size: 100 },
        { key: 'phone', type: 'string', required: false, size: 50 },
        { key: 'isVerified', type: 'boolean', required: false, default: false }
      ],
      indexes: [
        { key: 'email', type: 'unique', attributes: ['email'] },
        { key: 'username', type: 'unique', attributes: ['username'] }
      ]
    },
    {
      id: 'accounts',
      name: 'Accounts',
      permissions: [
        'read("any")',
        'create("any")',
        'update("any")',
        'delete("any")'
      ],
      attributes: [
        { key: 'userId', type: 'string', required: true, size: 255 },
        { key: 'accountNumber', type: 'string', required: true, size: 50 },
        { key: 'type', type: 'string', required: false, size: 50, default: 'savings' },
        { key: 'currency', type: 'string', required: false, size: 10, default: 'USD' },
        { key: 'balance', type: 'double', required: false, default: 0 },
        { key: 'status', type: 'string', required: false, size: 50, default: 'active' }
      ],
      indexes: [
        { key: 'userId', type: 'key', attributes: ['userId'] },
        { key: 'accountNumber', type: 'unique', attributes: ['accountNumber'] }
      ]
    },
    {
      id: 'transactions',
      name: 'Transactions',
      permissions: [
        'read("any")',
        'create("any")',
        'update("any")',
        'delete("any")'
      ],
      attributes: [
        { key: 'fromAccountId', type: 'string', required: true, size: 255 },
        { key: 'toAccountId', type: 'string', required: false, size: 255 },
        { key: 'amount', type: 'double', required: true },
        { key: 'currency', type: 'string', required: true, size: 10 },
        { key: 'type', type: 'string', required: true, size: 50 },
        { key: 'status', type: 'string', required: false, size: 50, default: 'pending' },
        { key: 'description', type: 'string', required: false, size: 1000 },
        { key: 'reference', type: 'string', required: false, size: 255 }
      ],
      indexes: [
        { key: 'fromAccountId', type: 'key', attributes: ['fromAccountId'] },
        { key: 'toAccountId', type: 'key', attributes: ['toAccountId'] }
      ]
    },
    {
      id: 'cards',
      name: 'Cards',
      permissions: [
        'read("any")',
        'create("any")',
        'update("any")',
        'delete("any")'
      ],
      attributes: [
        { key: 'userId', type: 'string', required: true, size: 255 },
        { key: 'accountId', type: 'string', required: true, size: 255 },
        { key: 'cardNumber', type: 'string', required: true, size: 20 },
        { key: 'expiryDate', type: 'string', required: true, size: 10 },
        { key: 'cvv', type: 'string', required: true, size: 10 },
        { key: 'status', type: 'string', required: false, size: 50, default: 'active' },
        { key: 'type', type: 'string', required: false, size: 50, default: 'debit' }
      ],
      indexes: [
        { key: 'userId', type: 'key', attributes: ['userId'] },
        { key: 'accountId', type: 'key', attributes: ['accountId'] },
        { key: 'cardNumber', type: 'unique', attributes: ['cardNumber'] }
      ]
    },
    {
      id: 'alerts',
      name: 'Alerts',
      permissions: [
        'read("any")',
        'create("any")',
        'update("any")',
        'delete("any")'
      ],
      attributes: [
        { key: 'userId', type: 'string', required: true, size: 255 },
        { key: 'type', type: 'string', required: true, size: 100 },
        { key: 'message', type: 'string', required: true, size: 2000 },
        { key: 'isRead', type: 'boolean', required: false, default: false }
      ],
      indexes: [
        { key: 'userId', type: 'key', attributes: ['userId'] }
      ]
    }
  ];

  for (const collection of collections) {
    console.log(`\n--- Processing collection: ${collection.name} ---`);
    
    // 1. Create Collection
    try {
      await databases.createCollection(
        DATABASE_ID,
        collection.id,
        collection.name,
        collection.permissions
      );
      console.log(`[+] Collection created: ${collection.id}`);
    } catch (error) {
      if (error.code === 409 || error.type === 'collection_already_exists') {
        console.log(`[*] Collection already exists: ${collection.id}`);
      } else {
        console.error(`[-] Error creating collection ${collection.id}:`, error.message);
        continue; // Skip attributes/indexes if collection creation genuinely failed
      }
    }

    // 2. Create Attributes
    for (const attribute of collection.attributes) {
      try {
        switch (attribute.type) {
          case 'string':
            await databases.createStringAttribute(
              DATABASE_ID,
              collection.id,
              attribute.key,
              attribute.size,
              attribute.required,
              attribute.default
            );
            break;
          case 'boolean':
            await databases.createBooleanAttribute(
              DATABASE_ID,
              collection.id,
              attribute.key,
              attribute.required,
              attribute.default
            );
            break;
          case 'double':
            await databases.createFloatAttribute(
              DATABASE_ID,
              collection.id,
              attribute.key,
              attribute.required,
              attribute.min,
              attribute.max,
              attribute.default
            );
            break;
        }
        console.log(`  [+] Attribute created: ${attribute.key}`);
      } catch (error) {
        if (error.code === 409 || error.type === 'attribute_already_exists') {
          console.log(`  [*] Attribute already exists: ${attribute.key}`);
        } else {
          console.error(`  [-] Error creating attribute ${attribute.key}:`, error.message);
        }
      }
    }

    // Give attributes a few seconds to process before creating indexes
    console.log(`  [~] Waiting for attributes to process before creating indexes...`);
    await new Promise(resolve => setTimeout(resolve, 3000));

    // 3. Create Indexes
    for (const index of collection.indexes) {
      try {
        await databases.createIndex(
          DATABASE_ID,
          collection.id,
          index.key,
          index.type,
          index.attributes,
          index.orders || []
        );
        console.log(`  [+] Index created: ${index.key}`);
      } catch (error) {
        if (error.code === 409 || error.type === 'index_already_exists') {
          console.log(`  [*] Index already exists: ${index.key}`);
        } else {
          console.error(`  [-] Error creating index ${index.key}:`, error.message);
        }
      }
    }
  }

  console.log('\n✅ Appwrite setup complete!');
  console.log('Database:', DATABASE_ID);
  console.log('Collections:', collections.map(c => c.name).join(', '));
}

setupAppwrite().catch(error => {
  console.error('Fatal error during setup:', error);
});