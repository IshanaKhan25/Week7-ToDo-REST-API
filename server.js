require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const taskRoutes = require('./routes/taskRoutes');
const authRoutes = require('./routes/authRoutes');
const app = express();
const clientOrigin = (process.env.CLIENT_URL || 'http://localhost:5173').replace(/\/+$/, '');

app.use(cors({ origin: clientOrigin }));
app.use(express.json({ limit: '20kb' }));
app.get('/', (_req, res) => res.json({ message: 'TaskBloom To-Do API is running.' }));
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use((err, _req, res, _next) => res.status(500).json({ message: 'Unexpected server error.' }));
const PORT = process.env.PORT || 4001;
connectDB().then(() => app.listen(PORT, () => console.log(`API listening on port ${PORT}`)));
