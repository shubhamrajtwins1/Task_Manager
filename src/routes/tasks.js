const express = require('express');
const Task = require('../models/Task');
const auth = require('../middleware/auth');
const role = require('../middleware/role');
const router = express.Router();

router.use(auth);

router.post('/', async (req, res) => {
  const task = new Task({ ...req.body, user: req.user.id });
  await task.save();
  res.status(201).json(task);
});

router.get('/', async (req, res) => {
  const tasks = await Task.find({ user: req.user.id });
  res.json(tasks);
});

router.put('/:id', async (req, res) => {
  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, user: req.user.id },
    req.body,
    { new: true }
  );
  res.json(task);
});

router.delete('/:id', role('admin'), async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: 'Task deleted' });
});

module.exports = router;