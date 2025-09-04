import { useEffect, useRef, useState } from "react";
import { io, Socket } from "socket.io-client";
import {
  ChatMessage,
  ClientToServerEvents,
  ServerToClientEvents,
  UserEvent,
} from "../types/socket";

const SERVER_URL = "http://localhost:5000";

export default function Chat() {
  const [socket, setSocket] = useState<Socket<
    ServerToClientEvents,
    ClientToServerEvents
  > | null>(null);
  const [username, setUsername] = useState<string>("");
  const [messages, setMessages] = useState<(ChatMessage | UserEvent)[]>([]);
  const [inputMessage, setInputMessage] = useState<string>("");
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom when new messages arrive
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Initialize socket connection
  useEffect(() => {
    const newSocket = io(SERVER_URL, {
      transports: ["websocket", "polling"],
    });

    newSocket.on("connect", () => {
      console.log("Connected to server");
      setIsConnected(true);
    });

    newSocket.on("disconnect", () => {
      console.log("Disconnected from server");
      setIsConnected(false);
    });

    newSocket.on("usernameAssigned", (data) => {
      console.log("Username assigned:", data.username);
      setUsername(data.username);
    });

    newSocket.on("chatMessage", (data: ChatMessage) => {
      console.log("New message:", data);
      setMessages((prev) => [...prev, data]);
    });

    newSocket.on("userJoined", (data: UserEvent) => {
      console.log("User joined:", data);
      setMessages((prev) => [...prev, data]);
    });

    newSocket.on("userLeft", (data: UserEvent) => {
      console.log("User left:", data);
      setMessages((prev) => [...prev, data]);
    });

    setSocket(newSocket);

    // Cleanup on unmount
    return () => {
      newSocket.close();
    };
  }, []);

  // Send message function
  const sendMessage = () => {
    if (socket && inputMessage.trim() && isConnected) {
      socket.emit("chatMessage", { message: inputMessage.trim() });
      setInputMessage("");
    }
  };

  // Handle Enter key press
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      sendMessage();
    }
  };

  // Format timestamp for display
  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Check if message is a system message (user join/leave)
  const isSystemMessage = (
    message: ChatMessage | UserEvent
  ): message is UserEvent => {
    return (
      "message" in message &&
      (message.message.includes("joined") || message.message.includes("left"))
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <div className="bg-white shadow-sm border-b px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-800">Chat App</h1>
          <div className="flex items-center space-x-4">
            {username && (
              <span className="text-sm text-gray-600">
                Welcome,{" "}
                <span className="font-semibold text-blue-600">{username}</span>
              </span>
            )}
            <div className="flex items-center space-x-2">
              <div
                className={`w-3 h-3 rounded-full ${
                  isConnected ? "bg-green-500" : "bg-red-500"
                }`}
              ></div>
              <span className="text-sm text-gray-600">
                {isConnected ? "Connected" : "Disconnected"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Messages Container */}
      <div className="flex-1 max-w-4xl mx-auto w-full px-6 py-4">
        <div className="bg-white rounded-lg shadow-sm border h-96 overflow-y-auto p-4">
          {messages.length === 0 ? (
            <div className="flex items-center justify-center h-full text-gray-500">
              <p>No messages yet. Start the conversation!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {messages.map((msg, index) => (
                <div key={index} className="flex flex-col">
                  {isSystemMessage(msg) ? (
                    // System message (user join/leave)
                    <div className="text-center">
                      <span className="text-sm text-gray-500 italic">
                        {msg.message} at {formatTimestamp(msg.timestamp)}
                      </span>
                    </div>
                  ) : (
                    // Chat message
                    <div className="flex flex-col">
                      <div className="flex items-baseline space-x-2">
                        <span className="font-semibold text-blue-600 text-sm">
                          {(msg as ChatMessage).username}
                        </span>
                        <span className="text-xs text-gray-500">
                          {formatTimestamp((msg as ChatMessage).timestamp)}
                        </span>
                      </div>
                      <p className="text-gray-800 mt-1 break-words">
                        {(msg as ChatMessage).message}
                      </p>
                    </div>
                  )}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>
      </div>

      {/* Input Container */}
      <div className="bg-white border-t px-6 py-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex space-x-4">
            <input
              ref={inputRef}
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={
                isConnected ? "Type your message..." : "Connecting..."
              }
              disabled={!isConnected}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
            />
            <button
              onClick={sendMessage}
              disabled={!isConnected || !inputMessage.trim()}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              Send
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Press Enter to send message
          </p>
        </div>
      </div>
    </div>
  );
}
