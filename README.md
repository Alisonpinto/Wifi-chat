# 💬 Wifi Chat

A simple, real-time chat web application built with **Node.js**, **Express**, and **Socket.io**. Users can send messages instantly to all connected clients with a beautiful, responsive UI.

## Features

✨ **Real-Time Messaging** - Messages are broadcast instantly to all connected users
🎨 **Beautiful UI** - Modern gradient design with smooth animations
📱 **Responsive Design** - Works on desktop and mobile devices
⚡ **Zero Latency** - Live updates powered by WebSockets via Socket.io
📊 **Connection Status** - See when you're connected to the server
👥 **User Tracking** - See active user count

## Project Structure

```
Wifi-chat/
├── server.js              # Main server file with Express and Socket.io setup
├── package.json           # Project dependencies
├── public/
│   ├── index.html        # Main HTML file
│   ├── css/
│   │   └── style.css     # Styling and responsive design
│   └── js/
│       └── client.js     # Client-side Socket.io code
└── README.md             # This file
```

## Prerequisites

- **Node.js** (v14 or higher)
- **npm** (comes with Node.js)

## Installation & Setup

### Step 1: Install Dependencies

```bash
npm install
```

This will install:
- **express** - Web framework
- **socket.io** - Real-time communication library

### Step 2: Start the Server

```bash
npm start
```

You should see:
```
✅ Chat server is running on port 3000
📝 Open your browser and go to: http://localhost:3000
```

## Running in GitHub Codespaces

GitHub Codespaces automatically forwards ports, making it easy to test your application:

### Steps:

1. **Open a terminal** in VS Code (or use the integrated terminal)

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the server**:
   ```bash
   npm start
   ```

4. **Access the application**:
   - Look for the "Forwarded Ports" tab in VS Code
   - Or open the "Ports" tab (pop-up at bottom right)
   - Click on the port `3000` or use "Open in Browser"
   - A new tab will open with your chat application

5. **Test with multiple windows**:
   - Open the same URL in multiple browser tabs or windows
   - Send messages from one tab - they appear instantly in all others!

### Using the Chat

- **Send a Message**: Type in the input box and press Enter or click "Send"
- **See Status**: The green "Connected" indicator at the top shows server connection
- **View User Count**: Check the footer to see active users
- **View Timestamps**: Each message displays the exact time it was sent

## How It Works

### Backend (server.js)

1. **Express Server** serves static files from the `public` folder
2. **Socket.io** handles real-time bidirectional communication
3. **Connection Events**:
   - `connection` - User connects
   - `send-message` - Receives message from client
   - `disconnect` - User disconnects
4. **Broadcasting** - Messages are sent to ALL connected clients using `io.emit()`

### Frontend (public/js/client.js)

1. **Socket Connection** - Connects to server on page load
2. **Listen for Events**:
   - `system-message` - Welcome and notifications
   - `receive-message` - Chat messages from users
   - `disconnect` - Connection lost
3. **Send Messages** - Emits `send-message` event when user submits form
4. **Display Messages** - Dynamically adds messages to the DOM with animations

### Styling (public/css/style.css)

- Modern gradient design
- Smooth animations
- Responsive grid layout
- Different styling for own messages vs. others
- Professional scrollbar styling

## Code Structure & Comments

All files include detailed comments explaining:
- What each function does
- How Socket.io events work
- HTML structure and form handling
- CSS styling approach
- JavaScript logic flow

Perfect for learning how real-time chat applications work!

## Configuration

To change the port, set the `PORT` environment variable:

```bash
# On macOS/Linux
PORT=8080 npm start

# On Windows (PowerShell)
$env:PORT=8080; npm start
```

## Troubleshooting

### Issue: "Port 3000 is already in use"
**Solution**: Kill the process using that port or use a different port:
```bash
PORT=3001 npm start
```

### Issue: "Cannot find module 'express' or 'socket.io'"
**Solution**: Make sure you've run `npm install`:
```bash
npm install
```

### Issue: Connection shows "Disconnected"
**Solution**: 
- Check that the server is running
- Check your firewall/network settings
- Try refreshing the page

### Issue: Messages not appearing in other tabs
**Solution**:
- Make sure all tabs are connected (check the status indicator)
- Try sending a message again
- Refresh all tabs and reconnect

## Learn More

- [Express.js Documentation](https://expressjs.com/)
- [Socket.io Documentation](https://socket.io/docs/)
- [Node.js Documentation](https://nodejs.org/docs/)
- [MDN Web Docs - WebSockets](https://developer.mozilla.org/en-US/docs/Web/API/WebSocket)

## Browser Support

Works on all modern browsers:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Opera 76+

## License

MIT

---

**Made with ❤️ for learning Node.js and real-time web applications**