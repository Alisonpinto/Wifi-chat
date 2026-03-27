// Import required modules
const express = require('express');
const http = require('http');
const socketIO = require('socket.io');
const path = require('path');

// Initialize Express app
const app = express();

// Create HTTP server from Express app
const server = http.createServer(app);

// Initialize Socket.io with the HTTP server
const io = socketIO(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Serve static files from the "public" folder
// This serves HTML, CSS, and JavaScript files
app.use(express.static(path.join(__dirname, 'public')));

// Route for the main page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Handle Socket.io connection events
io.on('connection', (socket) => {
  // Log when a user connects
  console.log('User connected:', socket.id);

  // Send welcome message to the connected client
  socket.emit('system-message', {
    text: 'Welcome to Wifi Chat! 👋',
    timestamp: new Date().toLocaleTimeString()
  });

  // Listen for incoming chat messages from clients
  socket.on('send-message', (data) => {
    console.log(`Message from ${socket.id}:`, data);

    // Broadcast the message to ALL connected clients
    io.emit('receive-message', {
      id: socket.id,
      text: data.text,
      timestamp: new Date().toLocaleTimeString()
    });
  });

  // Log when a user disconnects
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);

    // Notify all remaining users about the disconnection
    io.emit('user-disconnected', {
      id: socket.id,
      text: `A user has left the chat`,
      timestamp: new Date().toLocaleTimeString()
    });
  });

  // Handle any errors
  socket.on('error', (error) => {
    console.error('Socket error:', error);
  });
});

// Set the port - use environment variable or default to 3000
const PORT = process.env.PORT || 3000;

// Start the server
server.listen(PORT, "0.0.0.0", () => {
  console.log(`✅ Chat server is running on port ${PORT}`);
  console.log(`🌐 Public URL will work now`);
});
