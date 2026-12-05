# Node JS Basic

Learning the basics of Node.js and Express: running JavaScript with Node, reading files, and building HTTP servers.

## Learning Objectives
- Run JavaScript using NodeJS
- Use NodeJS modules
- Use specific Node JS modules to read files
- Use `process` to access command line arguments and the environment
- Create a small HTTP server using Node JS
- Create a small HTTP server using Express JS
- Create advanced routes with Express JS
- Use ES6 with Node JS with Babel-node
- Use Nodemon to develop faster

## Files

| Task | File | Description |
|------|------|-------------|
| 0 | `0-console.js` | `displayMessage` prints a string to STDOUT |
| 1 | `1-stdin.js` | Reads the user's name from stdin and prints it |
| 2 | `2-read_file.js` | `countStudents` reads a CSV file synchronously |
| 3 | `3-read_file_async.js` | `countStudents` reads a CSV file asynchronously |
| 4 | `4-http.js` | Small HTTP server with the `http` module on port 1245 |
| 5 | `5-http.js` | HTTP server with `/` and `/students` routes |
| 6 | `6-http_express.js` | Small HTTP server using Express |
| 7 | `7-http_express.js` | Express server with `/` and `/students` routes |
| 8 | `full_server/` | Organized Express server |

## Full server structure
- `full_server/server.js`: Express app on port 1245
- `full_server/utils.js`: `readDatabase` reads the CSV file
- `full_server/routes/index.js`: links routes to controllers
- `full_server/controllers/AppController.js`: homepage
- `full_server/controllers/StudentsController.js`: students lists

## Routes
- `GET /`: returns `Hello Holberton School!`
- `GET /students`: lists the students grouped by field
- `GET /students/:major`: lists the students in `CS` or `SWE`

## Usage
- `node 5-http.js database.csv`
- `node 7-http_express.js database.csv`
- `npm run dev`

## Author
- SaadTAr
