const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  return entries.flatMap(e => {
    const res = path.join(dir, e.name);
    return e.isDirectory() ? walk(res) : res;
  });
}

const exts = ['.js', '.json', '.sql', '.md'];
const files = walk(process.cwd()).filter(f => exts.includes(path.extname(f).toLowerCase()));
let errors = 0;
console.log('Checking', files.length, 'files');
files.forEach(f => {
  const rel = path.relative(process.cwd(), f);
  try {
    if (f.endsWith('.js')) {
      const r = spawnSync(process.execPath, ['--check', f], { encoding: 'utf8' });
      if (r.status !== 0) {
        errors++;
        console.error('\n[JS SYNTAX ERROR] ' + rel + '\n' + (r.stderr || r.stdout));
      } else {
        console.log('[OK] JS ' + rel);
      }
    } else if (f.endsWith('.json')) {
      const raw = fs.readFileSync(f, 'utf8');
      try {
        JSON.parse(raw);
        console.log('[OK] JSON ' + rel);
      } catch (e) {
        errors++;
        console.error('\n[JSON PARSE ERROR] ' + rel + '\n' + e.message);
      }
    } else if (f.endsWith('.sql')) {
      const raw = fs.readFileSync(f, 'utf8');
      if (raw.trim().length === 0) {
        errors++;
        console.error('\n[SQL EMPTY] ' + rel);
      } else {
        console.log('[OK] SQL ' + rel);
      }
    } else if (f.endsWith('.md')) {
      const raw = fs.readFileSync(f, 'utf8');
      if (raw.trim().length === 0) {
        errors++;
        console.error('\n[MD EMPTY] ' + rel);
      } else {
        console.log('[OK] MD ' + rel);
      }
    }
  } catch (e) {
    errors++;
    console.error('\n[ERROR] ' + rel + '\n' + e.message);
  }
});

console.log('\nSummary:');
console.log('Files checked:', files.length);
console.log('Errors found:', errors);
process.exit(errors > 0 ? 1 : 0);
