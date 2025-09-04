# Fullstack Chat App

A real-time chat application built with Next.js (frontend) and Express (backend), both using TypeScript and Socket.IO for real-time communication.

## 🏗️ Project Structure

```
chat-app/
├── client/                 # Next.js frontend
│   ├── src/
│   │   ├── app/           # Next.js 13+ app directory
│   │   ├── components/    # React components
│   │   └── lib/          # Utilities and configurations
│   ├── package.json
│   └── tsconfig.json
├── server/                # Express backend
│   ├── src/
│   │   ├── server.ts     # Main server file
│   │   └── types.ts      # TypeScript type definitions
│   ├── package.json
│   ├── tsconfig.json
│   └── nodemon.json
└── README.md
```

## 🚀 Features

### Server (Express + TypeScript + Socket.IO)

- ✅ Runs on port 5000
- ✅ Handles new client connections
- ✅ Assigns random usernames (e.g., "happy_hazrat", "cool_tiger")
- ✅ Listens for `chatMessage` events
- ✅ Broadcasts messages to all clients with username + message + timestamp
- ✅ User join/leave notifications
- ✅ CORS enabled for frontend communication
- ✅ Health check endpoint

### Client (Next.js + TypeScript + Socket.IO Client)

- ✅ Next.js 13+ with App Router
- ✅ TypeScript support
- ✅ Tailwind CSS for styling
- ✅ Socket.IO client integration
- ✅ Real-time chat interface

## 🛠️ Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### 1. Clone and Navigate

```bash
cd chat-app
```

### 2. Server Setup

```bash
cd server

# Install dependencies
npm install

# Run in development mode
npm run dev

# Or build and run production
npm run build
npm start
```

The server will start on `http://localhost:5000`

### 3. Client Setup

```bash
cd client

# Install dependencies (already done if using create-next-app)
npm install

# Install socket.io-client
npm install socket.io-client

# Run development server
npm run dev
```

The client will start on `http://localhost:3000`

## 📡 Socket.IO Events

### Client to Server

```typescript
// Send a chat message
socket.emit("chatMessage", { message: "Hello world!" });
```

### Server to Client

```typescript
// Receive assigned username
socket.on("usernameAssigned", (data) => {
  console.log("Your username:", data.username);
});

// Receive chat messages
socket.on("chatMessage", (data) => {
  console.log(`${data.username}: ${data.message} (${data.timestamp})`);
});

// User join/leave notifications
socket.on("userJoined", (data) => {
  console.log(`${data.username} joined the chat`);
});

socket.on("userLeft", (data) => {
  console.log(`${data.username} left the chat`);
});
```

## 🔧 Development Scripts

### Server

```bash
npm run dev      # Development with hot reload
npm run build    # Build TypeScript
npm start        # Run production build
```

### Client

```bash
npm run dev      # Development server
npm run build    # Build for production
npm start        # Run production build
npm run lint     # Run ESLint
```

## 🌐 API Endpoints

### Server Endpoints

- `GET /` - Server status and connected users
- `GET /health` - Health check

## 🎯 Next Steps

1. **Start the server**: `cd server && npm run dev`
2. **Start the client**: `cd client && npm run dev`
3. **Open browser**: Navigate to `http://localhost:3000`
4. **Test the chat**: Open multiple browser tabs to test real-time messaging

## 📝 Environment Variables

### Server

- `PORT` - Server port (default: 5000)

### Client

- `NEXT_PUBLIC_SERVER_URL` - Server URL (default: http://localhost:5000)

## 🧪 Testing

To test the chat functionality:

1. Start both server and client
2. Open multiple browser tabs/windows
3. Each tab will get a random username
4. Send messages and see them appear in real-time across all tabs

## 📦 Dependencies

### Server

- `express` - Web framework
- `socket.io` - Real-time communication
- `cors` - Cross-origin resource sharing
- `typescript` - Type safety
- `ts-node` - TypeScript execution
- `nodemon` - Development hot reload

### Client

- `next` - React framework
- `react` - UI library
- `socket.io-client` - Socket.IO client
- `typescript` - Type safety
- `tailwindcss` - CSS framework
- `eslint` - Code linting

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the ISC License.
