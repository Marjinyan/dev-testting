const express = require('express');
const { Sequelize, DataTypes } = require('sequelize');
const cors = require("cors")
const app = express();
const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());
app.use(cors())
app.use(express.static("public"))

// Create Sequelize instance
const sequelize = new Sequelize('test', 'root', '11111111', {
  host: 'localhost',
  dialect: 'mysql'
});

// Define User model
const User = sequelize.define('User', {
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  surname: {
    type: DataTypes.STRING,
    allowNull: false
  }
}, {
  tableName: 'users',
  timestamps: true
});

// Test connection and sync database
sequelize.authenticate()
  .then(() => {
    console.log('Connected to MySQL database');
    return sequelize.sync();
  })
  .then(() => {
    console.log('Database synced');
  })
  .catch(err => {
    console.error('Unable to connect to database:', err);
  });

// GET /api/users - Fetch all users
app.get('/api/users', async (req, res) => {
  try {
    const users = await User.findAll();
    res.json(users);
  } catch (err) {
    console.error('Error fetching users:', err);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// POST /api/users - Add a new user
app.post('/api/users', async (req, res) => {
  try {
    const { name, surname } = req.body;
    
    if (!name || !surname) {
      return res.status(400).json({ error: 'Name and surname are required' });
    }
    
    const user = await User.create({ name, surname });
    res.status(201).json({ 
      id: user.id, 
      name: user.name, 
      surname: user.surname,
      message: 'User added successfully' 
    });
  } catch (err) {
    console.error('Error inserting user:', err);
    res.status(500).json({ error: 'Failed to insert user' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
