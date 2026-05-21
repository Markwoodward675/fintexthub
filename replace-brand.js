const fs = require('fs');
const path = require('path');

// List of files to check (from earlier glob results)
const files = [
  'app/page.tsx',
  'app/register/page.tsx',
  'app/login/page.tsx',
  'app/about/page.tsx',
  'app/alerts/page.tsx',
  'app/apps/page.tsx',
  'app/chart/page.tsx',
  'app/contact/page.tsx',
  'app/dashboard/cards/page.tsx',
  'app/dashboard/page.tsx',
  'app/forgot-password/page.tsx',
  'app/grants/page.tsx',
  'app/privacy/page.tsx',
  'app/send-money/page.tsx',
  'app/terms-of-service/page.tsx',
  'app/verify/page.tsx',
  'app/admin/page.tsx',
  'app/admin/login/page.tsx',
  'app/admin/schema/page.tsx',
  'app/admin/transactions/page.tsx',
  'app/admin/users/page.tsx',
];

files.forEach(file => {
  const filePath = path.join(__dirname, file);
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    if (content.includes('Finexthubhub')) {
      content = content.replace(/Finexthubhub/g, 'Finexthub');
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`Updated: ${file}`);
    }
  }
});

console.log('All brand names updated!');
