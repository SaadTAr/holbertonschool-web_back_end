const http = require('http');
const fs = require('fs');

const DB_FILE = process.argv.length > 2 ? process.argv[2] : '';

function countStudents(path) {
  return new Promise((resolve, reject) => {
    fs.readFile(path, 'utf8', (err, data) => {
      if (err) {
        reject(new Error('Cannot load the database'));
        return;
      }
      const lines = data.split('\n').map((l) => l.trim()).filter((l) => l.length > 0);
      const students = lines.slice(1);
      const out = [`Number of students: ${students.length}`];
      const fields = {};
      for (const line of students) {
        const parts = line.split(',');
        const field = parts[parts.length - 1];
        if (!fields[field]) fields[field] = [];
        fields[field].push(parts[0]);
      }
      for (const [field, names] of Object.entries(fields)) {
        out.push(`Number of students in ${field}: ${names.length}. List: ${names.join(', ')}`);
      }
      resolve(out.join('\n'));
    });
  });
}

const app = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  if (req.url === '/students') {
    const header = 'This is the list of our students\n';
    countStudents(DB_FILE)
      .then((report) => res.end(`${header}${report}`))
      .catch((error) => res.end(`${header}${error.message}`));
  } else {
    res.end('Hello Holberton School!');
  }
});

app.listen(1245);

module.exports = app;
