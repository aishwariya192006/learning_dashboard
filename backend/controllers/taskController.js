import Task from '../models/Task.js';

// @desc    Get user tasks
// @route   GET /api/tasks
// @access  Private
const getTasks = async (req, res) => {
  const tasks = await Task.find({ userId: req.user._id });
  res.json(tasks);
};

// @desc    Create a task
// @route   POST /api/tasks
// @access  Private
const createTask = async (req, res) => {
  const { title, date } = req.body;

  const task = new Task({
    userId: req.user._id,
    title,
    date,
  });

  const createdTask = await task.save();
  res.status(201).json(createdTask);
};

// @desc    Update a task
// @route   PUT /api/tasks/:id
// @access  Private
const updateTask = async (req, res) => {
  const { title, date, completed } = req.body;

  const task = await Task.findById(req.params.id);

  if (task && task.userId.toString() === req.user._id.toString()) {
    task.title = title || task.title;
    task.date = date || task.date;
    if (completed !== undefined) {
      task.completed = completed;
    }

    const updatedTask = await task.save();
    res.json(updatedTask);
  } else {
    res.status(404).json({ message: 'Task not found or unauthorized' });
  }
};

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
// @access  Private
const deleteTask = async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (task && task.userId.toString() === req.user._id.toString()) {
    await Task.deleteOne({ _id: task._id });
    res.json({ message: 'Task removed' });
  } else {
    res.status(404).json({ message: 'Task not found or unauthorized' });
  }
};

export { getTasks, createTask, updateTask, deleteTask };
