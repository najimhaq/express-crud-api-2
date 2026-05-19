// routes/useRoutes.js
const express = require('express');
const router = express.Router();
const {
  getAllTodos,
  getSingleTodo,
  createTodo,
  updateTodo,
  deleteTodo,
} = require('../controllers/useControllers');

// :Get All Todos
router.get('/api/todos', getAllTodos);
router.get('/api/todos/:id', getSingleTodo);
router.post('/api/todos', createTodo);
router.put('/api/todos/:id', updateTodo);
router.delete('/api/todos/:id', deleteTodo);

module.exports = router;
