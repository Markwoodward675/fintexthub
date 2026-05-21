const fs = require('fs');
const path = require('path');

const sourceDir = path.join(__dirname, 'richboytech.com', 'bank');
const destDir = path.join(__dirname, 'app');
const publicDir = path.join(__dirname, 'public');

const websiteName = 'Finexthub';
const oldNames = ['Royal Trust Bank', 'Aurevia Trust', 'Finext'];
const baseUrl = 'https://project-jyg4d.vercel.app';
const oldUrls = ['https://richboytech.com/bank', 'https://aureviatrust.com'];

function createNextPage(htmlContent, pageName) {
  const fixedContent = htmlContent
    .replace(/src="(https?:\/\/[^"]+)"/g, (match, url) => {
      if (url.includes('images.unsplash.com')) {
        return `src="${url.replace(/@/g, '?')}"`;
      }
      return match;
    })
    .replace(/@click="darkMode = !darkMode; localStorage\.setItem\('darkMode', darkMode\)"/g, '@click="$store.darkMode.toggle()"')
    .replace(/x-show="darkMode"/g, 'x-show="$store.darkMode.isDark"')
    .replace(/x-show="!darkMode"/g, 'x-show="!$store.darkMode.isDark"')
    .replace(/:title="darkMode \? '[^']*' : '[^']*'"/g, ':title="$store.darkMode.isDark ? \'Switch to Light Mode\' : \'Switch to Dark Mode\'"');

  return `export default function Page() {
  return (
    <div 
      className="font-sans bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100"
      dangerouslySetInnerHTML={{ __html: \`${fixedContent.replace(/`/g, '\\`').replace(/\$/g, '\\$')}\` }}
      suppressHydrationWarning={true}
    />
  );
}`;
}

function convertDirectory(dirPath) {
  const files = fs.readdirSync(dirPath);
  
  files.forEach(file => {
    const filePath = path.join(dirPath, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      convertDirectory(filePath);
    } else if (file.endsWith('.html')) {
      let htmlContent = fs.readFileSync(filePath, 'utf8');
      
      oldNames.forEach(oldName => {
        htmlContent = htmlContent.replace(new RegExp(oldName, 'g'), websiteName);
      });
      
      oldUrls.forEach(oldUrl => {
        htmlContent = htmlContent.replace(new RegExp(oldUrl, 'g'), baseUrl);
      });
      
      htmlContent = htmlContent.replace(/href="([^"]+)\.html"/g, (match, href) => {
        return `href="/${href}"`;
      });
      
      htmlContent = htmlContent.replace(/src="(images|storage|temp)\/([^"]+)"/g, 'src="/$1/$2"');
      
      const relativePath = path.relative(sourceDir, filePath);
      const dirName = path.dirname(relativePath);
      const baseName = path.basename(relativePath, '.html');
      
      let destPagePath;
      if (baseName === 'index') {
        destPagePath = path.join(destDir, dirName, 'page.tsx');
      } else {
        destPagePath = path.join(destDir, dirName, baseName, 'page.tsx');
      }
      
      const destDirPath = path.dirname(destPagePath);
      if (!fs.existsSync(destDirPath)) {
        fs.mkdirSync(destDirPath, { recursive: true });
      }
      
      const nextPageContent = createNextPage(htmlContent, baseName);
      fs.writeFileSync(destPagePath, nextPageContent, 'utf8');
      console.log(`Created: ${destPagePath}`);
    } else if (['jpg', 'jpeg', 'png', 'gif', 'svg', 'ico', 'webp', 'mp4', 'webm', 'json'].includes(path.extname(file).substring(1))) {
      const relativePath = path.relative(sourceDir, filePath);
      const destFilePath = path.join(publicDir, relativePath);
      
      const destDirPath = path.dirname(destFilePath);
      if (!fs.existsSync(destDirPath)) {
        fs.mkdirSync(destDirPath, { recursive: true });
      }
      
      fs.copyFileSync(filePath, destFilePath);
      console.log(`Copied: ${destFilePath}`);
    }
  });
}

convertDirectory(sourceDir);
console.log('Conversion complete!');
