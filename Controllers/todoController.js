// myTodos list
let todos = [
  { id: 1, task: 'Learn Backend', done: false },
  { id: 2, task: 'Do Homework before 11:59', done: false },
  { id: 3, task: 'Get more work', done: false },
  { id: 4, task: 'Become the best back-end engineer', done: false }
]

// GET all todos
const getTodos = (req, res) => {
  res.json({ status: 'success', data: todos });
}

// GET a single todo
const getTodoById = (req, res) => {
  const id = parseInt(req.params.id);
  const todo = todos.find(t => t.id === id);
  if (!todo) return res.status(404).json({ status: 'error', message: 'Todo not found' });
  res.json({ status: 'success', data: todo });
}

// CREATE a new todo
const createTodo = (req, res) => {
  const { task } = req.body;
  if (!task) return res.status(400).json({ status: 'error', message: 'Task is required' });

  const newTodo = {
    id: todos.length + 1,
    task,
    done: false
  };

  todos.push(newTodo);
  res.status(201).json({ status: 'success', data: newTodo });
}

// UPDATE a todo
const updateTodo = (req, res) => {
  const id = parseInt(req.params.id);
  const todo = todos.find(t => t.id === id);
  if (!todo) return res.status(404).json({ status: 'error', message: 'Todo not found' });

  const { task, done } = req.body;
  if (task !== undefined) todo.task = task;
  if (done !== undefined) todo.done = done;

  res.json({ status: 'success', data: todo });
}

// DELETE a todo
const deleteTodo = (req, res) => {
  const id = parseInt(req.params.id);
  const index = todos.findIndex(t => t.id === id);
  if (index === -1) return res.status(404).json({ status: 'error', message: 'Todo not found' });

  const deletedTodo = todos.splice(index, 1);
  res.json({ status: 'success', data: deletedTodo[0] });
}

module.exports = { getTodos, getTodoById, createTodo, updateTodo, deleteTodo }