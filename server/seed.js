const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

dotenv.config();
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/assignmentdb';

const User = require('./src/models/User');
const Project = require('./src/models/Project');
const Task = require('./src/models/Task');

async function seed() {
  await mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
  await User.deleteMany({});
  await Project.deleteMany({});
  await Task.deleteMany({});

  const adminPass = await bcrypt.hash('password', 10);
  const admin = new User({ name: 'Admin', email: 'admin@example.com', passwordHash: adminPass, role: 'admin' });
  await admin.save();

  const userPass = await bcrypt.hash('password', 10);
  const user = new User({ name: 'User', email: 'user@example.com', passwordHash: userPass });
  await user.save();

  const project = new Project({ title: 'Sample Project', description: 'Seeded project', owner: admin._id, members: [admin._id, user._id] });
  await project.save();

  const task = new Task({ title: 'Sample Task', description: 'Seeded task', project: project._id, assignee: user._id });
  await task.save();

  console.log('Seed complete. Admin: admin@example.com / password');
  process.exit(0);
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
