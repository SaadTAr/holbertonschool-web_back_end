const fs = require('fs');

/**
 * Counts the students in a CSV database asynchronously.
 * @param {string} path - The path to the CSV file.
 * @returns {Promise}
 */
function countStudents(path) {
  return new Promise((resolve, reject) => {
    fs.readFile(path, 'utf8', (err, data) => {
      if (err) {
        reject(new Error('Cannot load the database'));
        return;
      }
      const lines = data.split('\n').map((l) => l.trim()).filter((l) => l.length > 0);
      const students = lines.slice(1);
      console.log(`Number of students: ${students.length}`);
      const fields = {};
      for (const line of students) {
        const parts = line.split(',');
        const field = parts[parts.length - 1];
        if (!fields[field]) fields[field] = [];
        fields[field].push(parts[0]);
      }
      for (const [field, names] of Object.entries(fields)) {
        console.log(`Number of students in ${field}: ${names.length}. List: ${names.join(', ')}`);
      }
      resolve();
    });
  });
}

module.exports = countStudents;
