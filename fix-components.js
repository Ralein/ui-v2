const fs = require('fs');
const path = require('path');

function processDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDir(fullPath);
    } else if (fullPath.endsWith('.component.ts')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let changed = false;

      // Match standalone: true
      if (content.match(/standalone\s*:\s*true\s*,?/g)) {
        content = content.replace(/standalone\s*:\s*true\s*,?\s*\n?/g, '');
        changed = true;
      }
      
      // Match imports: [...]
      // Since arrays can span multiple lines, we can match 'imports: [' up to the matching ']'
      let importsRegex = /imports\s*:\s*\[[\s\S]*?\]\s*,?\s*\n?/;
      if (importsRegex.test(content)) {
        content = content.replace(importsRegex, '');
        changed = true;
      }
      
      if (changed) {
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log('Fixed', fullPath);
      }
    }
  }
}

processDir(path.join(__dirname, 'src', 'app'));
