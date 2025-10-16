const Todo = require('../models/Todo');

// 1. Get all todos (NO CHANGES HERE)
exports.getAllTodos = async (req, res) => {
  try {
    const todos = await Todo.findAll({ order: [['createdAt', 'DESC']] });
    res.render('index', { todos: todos });
  } catch (err) {
    console.error("🔴 ERROR FETCHING TODOS:", err);
    res.status(500).send('Error fetching todos. Check server console for details.');
  }
};

// 2. Add a new todo (NO CHANGES HERE)
exports.addTodo = async (req, res) => {
  try {
    await Todo.create({ text: req.body.text });
    res.redirect('/');
  } catch (err) {
    console.error("🔴 ERROR ADDING TODO:", err);
    res.status(500).send('Error adding todo. Check server console for details.');
  }
};

// 3. Delete a todo (NO CHANGES HERE)
exports.deleteTodo = async (req, res) => {
  try {
    await Todo.destroy({ where: { id: req.params.id } });
    res.redirect('/');
  } catch (err)    {
    console.error("🔴 ERROR DELETING TODO:", err);
    res.status(500).send('Error deleting todo. Check server console for details.');
  }
};

// 4. ADD THIS ENTIRE NEW FUNCTION
exports.toggleTodo = async (req, res) => {
  try {
    // Step A: Find the specific todo by its ID.
    const todo = await Todo.findByPk(req.params.id);

    // Step B: Flip its 'completed' status.
    // If it was true, it becomes false. If false, it becomes true.
    todo.completed = !todo.completed;

    // Step C: Save the change back to the database.
    await todo.save();

    // Step D: Redirect to the homepage to see the result.
    res.redirect('/');
  } catch (err) {
    console.error("🔴 ERROR TOGGLING TODO:", err);
    res.status(500).send('Something went wrong while updating the todo.');
  }
};