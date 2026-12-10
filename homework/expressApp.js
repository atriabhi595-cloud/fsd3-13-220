// Part B - Employee Task Management REST API using Express.js

import express from 'express';

const app = express();
const PORT = 4000;

// Middleware to parse JSON request bodies
app.use(express.json());

// In-memory "database"
let tasks = [
  { id: 1, taskName: 'Develop Login Page', assignedTo: 'Rahul Sharma', status: 'Pending', priority: 'High' },
  { id: 2, taskName: 'Design Database Schema', assignedTo: 'Priya Singh', status: 'In Progress', priority: 'Medium' },
  { id: 3, taskName: 'Write Unit Tests', assignedTo: 'Amit Kumar', status: 'Completed', priority: 'Low' }
];

const REQUIRED_FIELDS = ['id', 'taskName', 'assignedTo', 'status', 'priority'];
const UPDATABLE_FIELDS = ['taskName', 'assignedTo', 'status', 'priority'];

const isEmpty = (value) => value === undefined || value === null || String(value).trim() === '';

// GET /tasks - all tasks
app.get('/tasks', (req, res) => {
  res.status(200).json(tasks);
});

// GET /tasks/:id - one task
app.get('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return res.status(404).json({ message: `Task with id ${req.params.id} not found` });
  }
  res.status(200).json(task);
});

// POST /tasks - add a task
app.post('/tasks', (req, res) => {
  const body = req.body || {};
  const missing = REQUIRED_FIELDS.filter((field) => isEmpty(body[field]));

  if (missing.length > 0) {
    return res.status(400).json({ message: `Missing required field(s): ${missing.join(', ')}` });
  }

  const id = Number(body.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ message: 'id must be an integer' });
  }
  if (tasks.some((t) => t.id === id)) {
    return res.status(409).json({ message: `Task with id ${id} already exists` });
  }

  const task = {
    id,
    taskName: body.taskName,
    assignedTo: body.assignedTo,
    status: body.status,
    priority: body.priority
  };
  tasks.push(task);
  res.status(201).json({ message: 'Task added successfully', task });
});

// PUT /tasks/:id - update a task
app.put('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return res.status(404).json({ message: `Task with id ${req.params.id} not found` });
  }

  const body = req.body || {};
  const provided = UPDATABLE_FIELDS.filter((field) => body[field] !== undefined);

  if (provided.length === 0) {
    return res.status(400).json({
      message: `Provide at least one field to update: ${UPDATABLE_FIELDS.join(', ')}`
    });
  }
  if (provided.some((field) => isEmpty(body[field]))) {
    return res.status(400).json({ message: 'Fields must not be empty' });
  }

  provided.forEach((field) => {
    task[field] = body[field];
  });
  res.status(200).json({ message: 'Task updated successfully', task });
});

// DELETE /tasks/:id - delete a task
app.delete('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = tasks.findIndex((t) => t.id === id);

  if (index === -1) {
    return res.status(404).json({ message: `Task with id ${req.params.id} not found` });
  }

  const [deletedTask] = tasks.splice(index, 1);
  res.status(200).json({ message: 'Task deleted successfully', task: deletedTask });
});

// Invalid JSON body and other errors
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Invalid JSON in request body' });
  }
  console.error(err);
  res.status(500).json({ message: 'Internal server error' });
});

// Unknown routes
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`Express Server running at http://localhost:${PORT}`);
});
