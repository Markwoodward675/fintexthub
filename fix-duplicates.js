const fs = require('fs');
const path = require('path');

const pageFiles = [
  'app/page.tsx',
  'app/verify/page.tsx',
  'app/terms-of-service/page.tsx',
  'app/send-money/page.tsx',
  'app/privacy/page.tsx',
  'app/grants/page.tsx',
  'app/forgot-password/page.tsx',
  'app/dashboard/cards/page.tsx',
  'app/dashboard/page.tsx',
  'app/contact/page.tsx',
  'app/chart/page.tsx',
  'app/apps/page.tsx',
  'app/alerts/page.tsx',
  'app/admin/page.tsx',
  'app/admin/login/page.tsx',
  'app/admin/schema/page.tsx',
  'app/admin/transactions/page.tsx',
  'app/admin/users/page.tsx',
];

const searchPattern = /<meta name="mobile-web-app-capable" content="yes">\s*<meta name="application-name" content="Finexthubhub">\s*<link rel="icon" sizes="512x512" href="https:\/\/richboytech\.com\/images\/icons\/icon-512x512\.png">\s*<!-- Add to homescreen for Safari on iOS -->\s*<meta name="apple-mobile-web-app-capable" content="yes">\s*<meta name="apple-mobile-web-app-status-bar-style" content="black">\s*<meta name="apple-mobile-web-app-title" content="Finexthubhub">/g;

const replacement = `<meta name="mobile-web-app-capable" content="yes">
<link rel="icon" sizes="512x512" href="https://richboytech.com/images/icons/icon-512x512.png">

<!-- Add to homescreen for Safari on iOS -->
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black">`;

pageFiles.forEach(file => {
  const filePath = path.join(__dirname, file);
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    if (searchPattern.test(content)) {
      content = content.replace(searchPattern, replacement);
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`Fixed: ${file}`);
    } else {
      console.log(`No duplicates found: ${file}`);
    }
  } else {
    console.log(`File not found: ${file}`);
  }
});

console.log('All files processed!');
