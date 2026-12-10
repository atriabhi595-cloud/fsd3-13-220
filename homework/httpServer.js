// Part A - Employee Task Management using Node.js built-in HTTP and FS modules
// (Express.js is intentionally NOT used here)

import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const PORT = 3000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// In-memory "database"
const tasks = [
  { id: 1, taskName: 'Develop Login Page', assignedTo: 'Rahul Sharma', status: 'Pending' },
  { id: 2, taskName: 'Design Database Schema', assignedTo: 'Priya Singh', status: 'In Progress' },
  { id: 3, taskName: 'Write Unit Tests', assignedTo: 'Amit Kumar', status: 'Completed' }
];

const REQUIRED_FIELDS = ['id', 'taskName', 'assignedTo', 'status'];

// Helper: send a response with status code, content type and body
const sendResponse = (res, statusCode, contentType, body) => {
  res.writeHead(statusCode, { 'Content-Type': contentType });
  res.end(body);
};

const sendJSON = (res, statusCode, data) =>
  sendResponse(res, statusCode, 'application/json', JSON.stringify(data, null, 2));

// Helper: validate task payload, returns an error message or null
const validateTask = (task) => {
  if (task === null || typeof task !== 'object' || Array.isArray(task)) {
    return 'Request body must be a JSON object';
  }
  const missing = REQUIRED_FIELDS.filter(
    (field) => task[field] === undefined || task[field] === null || task[field] === ''
  );
  if (missing.length > 0) {
    return `Missing required field(s): ${missing.join(', ')}`;
  }
  return null;
};

const server = http.createServer((req, res) => {
  // Ignore query strings, e.g. /tasks?x=1
  const { pathname } = new URL(req.url, `http://${req.headers.host}`);
  const method = req.method;

  // ---------- GET routes ----------
  if (pathname === '/' && method === 'GET') {
    return sendResponse(
      res,
      200,
      'text/html',
      '<h1>Welcome to Employee Task Management System</h1>' +
        '<p>Try: <a href="/tasks">/tasks</a> | <a href="/about">/about</a> | <a href="/home">/home</a></p>'
    );
  }

  if (pathname === '/tasks' && method === 'GET') {
    return sendJSON(res, 200, tasks);
  }

  if (pathname === '/about' && method === 'GET') {
    return sendResponse(
      res,
      200,
      'text/html',
      '<h1>About</h1>' +
        '<p>Employee Task Management Application built with the Node.js HTTP and FS modules. ' +
        'It lets you view employee tasks and add new ones. Data is stored in a JavaScript array.</p>'
    );
  }

  // ---------- Static file serving with FS module ----------
  if (pathname === '/home' && method === 'GET') {
    const filePath = path.join(__dirname, 'public', 'index.html');
    return fs.readFile(filePath, (err, content) => {
      if (err) {
        console.error('File read error:', err.message);
        return sendResponse(
          res,
          500,
          'text/html',
          '<h1>500 - Internal Server Error</h1><p>Unable to read the requested file.</p>'
        );
      }
      sendResponse(res, 200, 'text/html', content);
    });
  }

  // ---------- POST /add-task ----------
  if (pathname === '/add-task' && method === 'POST') {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
    });

    req.on('end', () => {
      let newTask;
      try {
        newTask = JSON.parse(body);
      } catch {
        return sendJSON(res, 400, { error: 'Invalid JSON format' });
      }

      const validationError = validateTask(newTask);
      if (validationError) {
        return sendJSON(res, 400, { error: validationError });
      }

      if (tasks.some((task) => task.id === newTask.id)) {
        return sendJSON(res, 409, { error: `Task with id ${newTask.id} already exists` });
      }

      const { id, taskName, assignedTo, status } = newTask;
      const task = { id, taskName, assignedTo, status };
      tasks.push(task);
      sendJSON(res, 201, { message: 'Task added successfully', task });
    });

    req.on('error', () => sendJSON(res, 400, { error: 'Invalid request' }));
    return;
  }

  // ---------- Known path but wrong method ----------
  if (['/', '/tasks', '/about', '/home', '/add-task'].includes(pathname)) {
    return sendJSON(res, 405, { error: `Method ${method} not allowed on ${pathname}` });
  }

  // ---------- 404 for everything else ----------
  sendResponse(res, 404, 'text/html', '<h1>404 - Page Not Found</h1>');
});

server.listen(PORT, () => {
  console.log(`HTTP Server running at http://localhost:${PORT}`);
});
