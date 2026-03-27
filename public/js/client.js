// ============================================
// WIFI CHAT - CLIENT-SIDE SOCKET.IO CODE
// ============================================

// Initialize Socket.io connection
// io() automatically connects to the server at the current URL
const socket = io();

// Track user count
let userCount = 1;

// Get DOM elements
const messageForm = document.getElementById('messageForm');
const messageInput = document.getElementById('messageInput');
const messagesContainer = document.getElementById('messages');
const statusIndicator = document.getElementById('status');
const userCountDisplay = document.getElementById('userCount');

// ============================================
// Socket Connection Events
// ============================================

// Event: When successfully connected to the server
socket.on('connect', () => {
  console.log('✅ Connected to server');
  updateConnectionStatus(true);
});

// Event: When disconnected from the server
socket.on('disconnect', () => {
  console.log('❌ Disconnected from server');
  updateConnectionStatus(false);
});

// Event: When a connection error occurs
socket.on('connect_error', (error) => {
  console.error('Connection error:', error);
  updateConnectionStatus(false);
});

// ============================================
// Chat Message Events
// ============================================

// Event: Receive system messages (welcome messages, notifications)
socket.on('system-message', (data) => {
  displayMessage(data.text, 'system', data.timestamp);
});

// Event: Receive broadcast messages from other users
socket.on('receive-message', (data) => {
  // Determine if this message is from the current user or another user
  const messageType = socket.id === data.id ? 'own' : 'other';
  displayMessage(data.text, messageType, data.timestamp);
});

// Event: When another user disconnects
socket.on('user-disconnected', (data) => {
  displayMessage(data.text, 'system', data.timestamp);
  userCount = Math.max(1, userCount - 1);
  updateUserCount();
});

// Event: Receive confirmation that message was received
socket.on('message-received', (data) => {
  console.log('Message delivered:', data);
});

// ============================================
// Form Submission - Send Message
// ============================================

messageForm.addEventListener('submit', (e) => {
  e.preventDefault(); // Prevent page reload

  const messageText = messageInput.value.trim();

  // Don't send empty messages
  if (!messageText) {
    return;
  }

  // Emit the message to the server
  // The server will broadcast it to all connected clients
  socket.emit('send-message', {
    text: messageText,
    timestamp: new Date().toLocaleTimeString()
  });

  // Clear the input field and focus it for next message
  messageInput.value = '';
  messageInput.focus();
});

// ============================================
// Helper Functions
// ============================================

/**
 * Display a message in the chat area
 * @param {string} text - The message text
 * @param {string} type - Type of message: 'own', 'other', or 'system'
 * @param {string} timestamp - The time the message was sent
 */
function displayMessage(text, type, timestamp) {
  // Create message element
  const messageDiv = document.createElement('div');
  messageDiv.className = `message ${type}`;

  // Create message text element
  const messageText = document.createElement('div');
  messageText.className = 'message-text';
  messageText.textContent = text;

  // Create timestamp element
  const timeElement = document.createElement('div');
  timeElement.className = 'message-time';
  timeElement.textContent = timestamp || new Date().toLocaleTimeString();

  // Append text and timestamp to message div
  messageDiv.appendChild(messageText);
  messageDiv.appendChild(timeElement);

  // Add message to chat area
  messagesContainer.appendChild(messageDiv);

  // Scroll to the bottom to show the latest message
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

/**
 * Update the connection status indicator
 * @param {boolean} isConnected - Whether the client is connected to the server
 */
function updateConnectionStatus(isConnected) {
  if (isConnected) {
    statusIndicator.textContent = '● Connected';
    statusIndicator.className = 'status connected';
  } else {
    statusIndicator.textContent = '● Disconnected';
    statusIndicator.className = 'status disconnected';
  }
}

/**
 * Update the user count display
 */
function updateUserCount() {
  userCountDisplay.textContent = userCount;
}

// ============================================
// Initialize
// ============================================

console.log('💬 Wifi Chat client loaded');
console.log('Waiting for connection...');

// Focus on input field when page loads
messageInput.focus();
