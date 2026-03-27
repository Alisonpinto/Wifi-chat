# 🚀 Quick Start Guide

## For GitHub Codespaces (Fastest Way!)

### 1️⃣ Install Dependencies
```bash
npm install
```

### 2️⃣ Start Server
```bash
npm start
```

You'll see:
```
✅ Chat server is running on port 3000
📝 Open your browser and go to: http://localhost:3000
```

### 3️⃣ Open in Browser
- Click the **Forwarded Ports** notification (bottom right)
- Or go to the **Ports** tab and click the `3000` port
- A new browser tab will open with your chat app! 🎉

### 4️⃣ Test It Out
- Open the URL in **multiple browser tabs** or windows
- Type a message in one tab
- See it instantly appear in all other tabs! ⚡

---

## For Local Machine

### Requirements
- Node.js installed ([Download here](https://nodejs.org/))
- Terminal/Command Prompt

### Steps

1. **Navigate to project folder**
   ```bash
   cd Wifi-chat
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the server**
   ```bash
   npm start
   ```

4. **Open in browser**
   - Go to: `http://localhost:3000`

5. **Test with multiple windows**
   - Open multiple browser windows/tabs at `http://localhost:3000`
   - Send messages - they sync instantly!

---

## What's in This Project?

📁 **server.js** - Node.js server with Express and Socket.io
📁 **public/index.html** - Chat UI
🎨 **public/css/style.css** - Beautiful styling
💻 **public/js/client.js** - Real-time chat logic
📦 **package.json** - Project dependencies

---

## Common Issues?

| Problem | Solution |
|---------|----------|
| Port 3000 in use | `PORT=3001 npm start` |
| Dependencies not found | Run `npm install` |
| Can't connect | Check server is running & try refreshing |
| Messages not syncing | Refresh all browser tabs |

---

## Learn & Explore

- Open `server.js` to see how Socket.io works
- Check `public/js/client.js` for real-time messaging code
- Modify `public/css/style.css` to customize colors
- Uncomment `console.log` statements in browser DevTools to see events

**Happy chatting! 💬**
