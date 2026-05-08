const express = require('express');
const router = express.Router();
const Project = require('../models/Project');
const { auth } = require('../middleware/auth');

router.post('/', auth, async (req, res) => {
  const { title, description } = req.body;
  if (!title) return res.status(400).json({ message: 'Missing title' });
  try {
    const project = new Project({ title, description, owner: req.user._id, members: [req.user._id] });
    await project.save();
    res.json(project);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const projects = await Project.find({ members: req.user._id }).populate('owner', 'name email');
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/:id', auth, async (req, res) => {
  try {
    const project = await Project.findById(req.params.id).populate('owner', 'name email');
    if (!project) return res.status(404).json({ message: 'Not found' });
    if (!project.members.includes(req.user._id)) return res.status(403).json({ message: 'Forbidden' });
    res.json(project);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update project (title, description, members)
router.put('/:id', auth, async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Not found' });
    // only members can update
    if (!project.members.includes(req.user._id)) return res.status(403).json({ message: 'Forbidden' });
    const { title, description, members } = req.body;
    if (title !== undefined) project.title = title;
    if (description !== undefined) project.description = description;
    if (members !== undefined && Array.isArray(members)) project.members = members;
    await project.save();
    res.json(project);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete project (owner only)
router.delete('/:id', auth, async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Not found' });
    if (String(project.owner) !== String(req.user._id)) return res.status(403).json({ message: 'Only owner can delete' });
    await project.remove();
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
