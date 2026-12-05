import fs from 'fs';

const readDatabase = (filePath) => new Promise((resolve, reject) => {
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      reject(new Error('Cannot load the database'));
      return;
    }
    const lines = data.split('\n').map((l) => l.trim()).filter((l) => l.length > 0);
    const fields = {};
    for (const line of lines.slice(1)) {
      const parts = line.split(',');
      const field = parts[parts.length - 1];
      if (!fields[field]) fields[field] = [];
      fields[field].push(parts[0]);
    }
    resolve(fields);
  });
});

export default readDatabase;
