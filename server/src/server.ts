import cors from "cors";
import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import { ClientToServerEvents, ServerToClientEvents } from "./types";

const app = express();
const server = createServer(app);
const io = new Server<ClientToServerEvents, ServerToClientEvents>(server, {
  cors: {
    origin: "http://localhost:3000", // Next.js client URL
    methods: ["GET", "POST"],
  },
});

// Middleware
app.use(cors());
app.use(express.json());

// Store connected users
const connectedUsers = new Map<string, string>();

// Generate random username
const generateUsername = (): string => {
  const adjectives = [
    "happy",
    "cool",
    "smart",
    "brave",
    "kind",
    "wise",
    "funny",
    "bright",
  ];
  const nouns = [
    "hazrat",
    "tiger",
    "eagle",
    "dragon",
    "phoenix",
    "wolf",
    "lion",
    "bear",
  ];

  const randomAdjective =
    adjectives[Math.floor(Math.random() * adjectives.length)];
  const randomNoun = nouns[Math.floor(Math.random() * nouns.length)];

  return `${randomAdjective}_${randomNoun}`;
};

// Socket.IO connection handling
io.on("connection", (socket) => {
  console.log(`New client connected: ${socket.id}`);

  // Assign a random username to the new client
  const username = generateUsername();
  connectedUsers.set(socket.id, username);

  // Send the assigned username to the client
  socket.emit("usernameAssigned", { username });

  // Notify all clients about the new user
  socket.broadcast.emit("userJoined", {
    username,
    message: `${username} joined the chat`,
    timestamp: new Date().toISOString(),
  });

  // Handle chat messages
  socket.on("chatMessage", (data: { message: string }) => {
    const userUsername = connectedUsers.get(socket.id);
    if (userUsername && data.message.trim()) {
      const messageData = {
        username: userUsername,
        message: data.message.trim(),
        timestamp: new Date().toISOString(),
      };

      // Broadcast the message to all connected clients
      io.emit("chatMessage", messageData);
      console.log(`Message from ${userUsername}: ${data.message}`);
    }
  });

  // Handle disconnection
  socket.on("disconnect", () => {
    const username = connectedUsers.get(socket.id);
    if (username) {
      connectedUsers.delete(socket.id);

      // Notify all clients about the user leaving
      socket.broadcast.emit("userLeft", {
        username,
        message: `${username} left the chat`,
        timestamp: new Date().toISOString(),
      });

      console.log(`User ${username} disconnected`);
    }
  });
});

// Basic route
app.get("/", (req, res) => {
  res.json({
    message: "Chat Server is running!",
    connectedUsers: connectedUsers.size,
    users: Array.from(connectedUsers.values()),
  });
});

// Health check route
app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    timestamp: new Date().toISOString(),
    connectedUsers: connectedUsers.size,
  });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📡 Socket.IO server ready for connections`);
  console.log(`🌐 Health check available at http://localhost:${PORT}/health`);
});
