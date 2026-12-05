const fs = require('fs');

/**
 * Counts the students in a CSV database synchronously.
 * @param {string} path - The path to the CSV file.
 */
function countStudents(path) {
  let data;
  try {
    data = fs.readFileSync(path, 'utf8');
  } catch (err) {
    throw new Error('Cannot load the database');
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
}

module.exports = countStudents;
