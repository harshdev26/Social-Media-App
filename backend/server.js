require('dotenv').config();
const express = require('express');
const http = require('http');
const connectDB = require('./config/db');
const cors = require('cors');
const path = require('path');

const authRouter = require('./routes/auth');
const postsRouter = require('./routes/posts');
const usersRouter = require('./routes/users');

const app = express();
const server = http.createServer(app);
const { Server } = require('socket.io');

const io = new Server(server, {
  cors: { origin: process.env.CLIENT_URL || '*' }
});

io.on('connection', (socket) => {
  console.log('socket connected', socket.id);
  socket.on('newPost', (post) => {
    socket.broadcast.emit('newPost', post);
  });
  socket.on('disconnect', () => console.log('socket disconnected', socket.id));
});

app.use(express.json());
app.use(cors({ origin: process.env.CLIENT_URL || '*' }));

// make uploads static
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/auth', authRouter);
app.use('/api/posts', postsRouter);
app.use('/api/users', usersRouter);

const PORT = process.env.PORT || 5000;

connectDB(process.env.MONGO_URI || 'mongodb://localhost:27017/socialdb');

server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
