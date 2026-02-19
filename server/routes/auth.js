const router = require('express').Router();
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const usersFilePath = path.join(__dirname, '../data/users.json');

// Helper to read users
const getUsers = () => {
    if (!fs.existsSync(usersFilePath)) {
        return [];
    }
    const data = fs.readFileSync(usersFilePath);
    try {
        return JSON.parse(data);
    } catch (e) {
        return [];
    }
};

// Helper to save users
const saveUsers = (users) => {
    fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2));
};

// Register
router.post('/register', async (req, res) => {
    try {
        const { username, email, password } = req.body;
        if (!username || !email || !password) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        const users = getUsers();
        // Check if user exists
        const existingUser = users.find(user => user.email === email || user.username === username);

        if (existingUser) {
            return res.status(400).json({ message: 'Account already exists' });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = {
            _id: Date.now().toString(), // Simple ID generation
            username,
            email,
            password: hashedPassword,
            savedShows: []
        };

        users.push(newUser);
        saveUsers(users);

        const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, { expiresIn: '1d' });

        res.status(201).json({ user: { ...newUser, password: '' }, token });
    } catch (err) {
        console.error(err);
        res.status(500).json(err);
    }
});

// Login
router.post('/login', async (req, res) => {
    try {
        const users = getUsers();
        // Find user by email OR username
        const user = users.find(u => u.email === req.body.email || u.username === req.body.email);

        if (!user) {
            return res.status(401).json('Wrong password or username!');
        }

        const validPassword = await bcrypt.compare(req.body.password, user.password);
        if (!validPassword) {
            return res.status(401).json('Wrong password or username!');
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
        const { password, ...info } = user;

        res.status(200).json({ ...info, token });
    } catch (err) {
        res.status(500).json(err);
    }
});

module.exports = router;
