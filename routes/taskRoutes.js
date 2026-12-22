const express = require('express');
const mongoose = require('mongoose');
const Task = require('../models/Task');
const authenticate = require('../middleware/auth');
const router = express.Router();
router.use(authenticate);
const validId = (id) => mongoose.isValidObjectId(id);

router.post('/', async (req, res) => {
  try {
    const { title, description = '', dueDate = null } = req.body;
    if (typeof title !== 'string' || !title.trim()) return res.status(400).json({ message: 'Task title is required.' });
    if (description && typeof description !== 'string') return res.status(400).json({ message: 'Description must be text.' });
    const task = await Task.create({ user: req.user.id, title: title.trim(), description, dueDate: dueDate || null });
    res.status(201).json({ message: 'Task created successfully.', task });
  } catch (error) { res.status(400).json({ message: 'Unable to create task.', error: error.message }); }
});
router.get('/', async (req, res) => {
  try {
    const filter = { user: req.user.id };
    if (req.query.status === 'completed') filter.isCompleted = true;
    if (req.query.status === 'incomplete') filter.isCompleted = false;
    const tasks = await Task.find(filter).sort({ dueDate: 1, createdAt: -1 });
    res.json({ message: 'Tasks fetched successfully.', count: tasks.length, tasks });
  } catch (error) { res.status(500).json({ message: 'Unable to fetch tasks.', error: error.message }); }
});
router.get('/:id', async (req, res) => {
  if (!validId(req.params.id)) return res.status(400).json({ message: 'Invalid task ID.' });
  const task = await Task.findOne({ _id: req.params.id, user: req.user.id });
  if (!task) return res.status(404).json({ message: 'Task not found.' });
  res.json({ task });
});
router.put('/:id', async (req, res) => {
  if (!validId(req.params.id)) return res.status(400).json({ message: 'Invalid task ID.' });
  const updates = {};
  for (const key of ['title', 'description', 'isCompleted', 'dueDate']) if (req.body[key] !== undefined) updates[key] = req.body[key];
  if (updates.title !== undefined && (typeof updates.title !== 'string' || !updates.title.trim())) return res.status(400).json({ message: 'Task title cannot be empty.' });
  if (updates.title) updates.title = updates.title.trim();
  try {
    const task = await Task.findOneAndUpdate({ _id: req.params.id, user: req.user.id }, updates, { new: true, runValidators: true });
    if (!task) return res.status(404).json({ message: 'Task not found.' });
    res.json({ message: 'Task updated successfully.', task });
  } catch (error) { res.status(400).json({ message: 'Unable to update task.', error: error.message }); }
});
router.delete('/:id', async (req, res) => {
  if (!validId(req.params.id)) return res.status(400).json({ message: 'Invalid task ID.' });
  const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user.id });
  if (!task) return res.status(404).json({ message: 'Task not found.' });
  res.json({ message: 'Task deleted successfully.', task });
});
module.exports = router;
