// controllers/useControllers.js
const asyncHandler = require('../middleware/asyncHandler');
const Todos = require('../models/todos');

// *get all todos - get
const getAllTodos = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    count: Todos.length,
    data: Todos,
  });
});
//*get a single todo with :id
const getSingleTodo = asyncHandler(async (req, res) => {
  const id = parseInt(req.params.id);
  const todo = Todos.find((todo) => todo.id === id);
  if (!todo) {
    res.status(404);
    throw new Error(`Todo not found with id ${id}`);
  }

  res.status(200).json({
    success: true,
    data: todo,
  });
});

//*create a todo - Post
const createTodo = asyncHandler(async (req, res) => {
  const { title, description, status, date } = req.body;

  // Validation
  if (!title || !description) {
    res.status(400);
    throw new Error('Please provide title and description');
  }

  //Generate new ID
  const maxId = Todos.length > 0 ? Math.max(...Todos.map((t) => t.id)) : 0;
  //Create new todo
  const newTodo = {
    id: maxId + 1,
    title,
    description,
    status: status || 'active',
    date: date || new Date().toISOString().split('T')[0],
  };

  Todos.push(newTodo);

  res.status(201).json({
    success: true,
    data: newTodo,
  });
});
//*update todo -1 - put
// const updateTodo = asyncHandler(async (req, res) => {
//   const id = parseInt(req.params.id);
//   const { title, description, status, date } = req.body;

//   const todoIndex = Todos.findIndex((todo) => todo.id === id);

//   if (todoIndex === -1) {
//     res.status(404);
//     throw new Error(`Todo not found with id ${id}`);
//   }

//    Update todo
//   Todos[todoIndex] = {
//     ...Todos[todoIndex],
//     title: title || Todos[todoIndex].title,
//     description: description || Todos[todoIndex].description,
//     status: status || Todos[todoIndex].status,
//     date: date || Todos[todoIndex].date,
//   };
//   res.status(200).json({
//     success: true,
//     data: Todos[todoIndex],
//   });
// });

//*update todo-2 - put
const updateTodo = asyncHandler(async (req, res) => {
  const id = parseInt(req.params.id);
  const todo = Todos.find((todo) => todo.id === id);

  // Validation
  if (!todo) {
    res.status(404);
    throw new Error(`Todo not found with id ${id}`);
  }

  // update only provided fields
  const { title, description, status, date } = req.body;

  if (title) todo.title = title;
  if (description) todo.description = description;
  if (status) todo.status = status;
  if (date) todo.date = date;

  res.status(200).json({
    success: true,
    data: todo,
  });
});
//*delete todo
const deleteTodo = asyncHandler(async (req, res) => {
  const id = parseInt(req.params.id);
  const todoIndex = Todos.findIndex((todo) => todo.id === id);
  if (todoIndex === -1) {
    res.status(404);
    throw new Error(`Todo not found with id ${id}`);
  }
  //delete todo
  const deleteTodo = Todos.splice(todoIndex, 1);
  res.status(200).json({
    success: true,
    message: `Todo with id ${id} deleted successfully`,
    data: deleteTodo,
  });
});
module.exports = {
  getAllTodos,
  getSingleTodo,
  createTodo,
  updateTodo,
  deleteTodo,
};
