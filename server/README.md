# Chat App Server

Express + TypeScript + Socket.IO chat server that handles real-time messaging.

## Features

- **Port 5000**: Server runs on port 5000
- **Random Usernames**: Assigns random usernames like "happy_hazrat", "cool_tiger", etc.
- **Real-time Messaging**: Handles chatMessage events and broadcasts to all clients
- **User Management**: Tracks connected users and notifies about joins/leaves
- **TypeScript**: Fully typed with Socket.IO event types

## Socket.IO Events

### Client to Server

- `chatMessage`: Send a chat message
  ```typescript
  socket.emit("chatMessage", { message: "Hello world!" });
  ```

### Server to Client

- `usernameAssigned`: Receive assigned username

  ```typescript
  socket.on("usernameAssigned", (data) => {
    console.log("Your username:", data.username);
  });
  ```

- `chatMessage`: Receive chat messages from other users

  ```typescript
  socket.on("chatMessage", (data) => {
    console.log(`${data.username}: ${data.message} (${data.timestamp})`);
  });
  ```

- `userJoined`: Notify when a user joins
- `userLeft`: Notify when a user leaves

## API Endpoints

- `GET /`: Server status and connected users
- `GET /health`: Health check endpoint

## Development

```bash
# Install dependencies
npm install

# Run in development mode (with hot reload)
npm run dev

# Build for production
npm run build

# Run production build
npm start
```

## Environment Variables

- `PORT`: Server port (default: 5000)
