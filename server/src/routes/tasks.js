const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const Project = require('../models/Project');
const { auth } = require('../middleware/auth');

router.post('/', auth, async (req, res) => {
  const { title, project: projectId, assignee, dueDate } = req.body;
  if (!title || !projectId) return res.status(400).json({ message: 'Missing fields' });
  try {
    const project = await Project.findById(projectId);
    if (!project) return res.status(404).json({ message: 'Project not found' });
    if (!project.members.includes(req.user._id)) return res.status(403).json({ message: 'Forbidden' });
    const task = new Task({ title, project: projectId, assignee, dueDate });
    await task.save();
    res.json(task);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/project/:projectId', auth, async (req, res) => {
  try {
    const project = await Project.findById(req.params.projectId);
    if (!project) return res.status(404).json({ message: 'Project not found' });
    if (!project.members.includes(req.user._id)) return res.status(403).json({ message: 'Forbidden' });
    const tasks = await Task.find({ project: req.params.projectId }).populate('assignee', 'name email');
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Not found' });
    const project = await Project.findById(task.project);
    if (!project.members.includes(req.user._id)) return res.status(403).json({ message: 'Forbidden' });
    const updates = req.body;
    Object.assign(task, updates);
    await task.save();
    res.json(task);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete task
router.delete('/:id', auth, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Not found' });
    const project = await Project.findById(task.project);
    if (!project.members.includes(req.user._id)) return res.status(403).json({ message: 'Forbidden' });
    await task.remove();
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
