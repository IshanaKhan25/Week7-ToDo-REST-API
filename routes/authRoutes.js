const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const authenticate = require('../middleware/auth');
const router = express.Router();

const tokenFor = (user) => jwt.sign({ id: user._id, name: user.name, email: user.email }, process.env.JWT_SECRET, { expiresIn: '7d' });

router.post('/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name?.trim() || !email?.trim() || !password) return res.status(400).json({ message: 'Name, email and password are required.' });
    if (password.length < 8) return res.status(400).json({ message: 'Password must contain at least 8 characters.' });
    const normalizedEmail = email.trim().toLowerCase();
    if (await User.findOne({ email: normalizedEmail })) return res.status(409).json({ message: 'An account with this email already exists.' });
    const user = await User.create({ name: name.trim(), email: normalizedEmail, password: await bcrypt.hash(password, 12) });
    return res.status(201).json({ message: 'Account created successfully.', token: tokenFor(user), user: { id: user._id, name: user.name, email: user.email } });
  } catch (error) { return res.status(500).json({ message: 'Unable to create account.', error: error.message }); }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email and password are required.' });
    const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+password');
    if (!user || !(await bcrypt.compare(password, user.password))) return res.status(401).json({ message: 'Email or password is incorrect.' });
    return res.status(200).json({ message: 'Signed in successfully.', token: tokenFor(user), user: { id: user._id, name: user.name, email: user.email } });
  } catch (error) { return res.status(500).json({ message: 'Unable to sign in.', error: error.message }); }
});

router.get('/me', authenticate, async (req, res) => {
  const user = await User.findById(req.user.id).select('name email');
  if (!user) return res.status(401).json({ message: 'Account not found.' });
  res.json({ user: { id: user._id, name: user.name, email: user.email } });
});
module.exports = router;
