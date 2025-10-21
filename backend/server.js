const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const cors = require('cors');
const authRoutes = require('./routes/auth');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// MongoDB connection
// We're deploying MongoDB in the cluster under service name `mongo`.
// Use `mongodb://mongo:27017/myapp` in Kubernetes. If running locally adjust accordingly.
const MONGO_URI = 'mongodb://mongo:27017/myapp'; // <-- in-cluster mongo service
mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error', err));

app.use('/api/auth', authRoutes);

app.get('/api/ping', (req, res) => res.json({ msg: 'pong' }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
