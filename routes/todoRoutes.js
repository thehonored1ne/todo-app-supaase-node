// routes/todoRoutes.js

const express = require('express');
const router = express.Router();
const todoController = require('../controllers/todoController');

// Main route to display all todos
router.get('/', todoController.getAllTodos);

// Route to handle adding a new todo
router.post('/add', todoController.addTodo);

// Route to handle deleting a todo
router.post('/delete/:id', todoController.deleteTodo);

// ADD THIS NEW ROUTE
router.post('/toggle/:id', todoController.toggleTodo);

module.exports = router;