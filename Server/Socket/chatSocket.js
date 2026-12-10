const jwt = require("jsonwebtoken");
const User = require("../Models/User");
const Message = require("../Models/Message");

const CHAT_ROOM = "nextask-global-chat";

const getCookie = (cookieHeader, name) => {
  if (!cookieHeader) return null;

  const cookies = cookieHeader.split(";");

  for (const cookie of cookies) {
    const [key, ...value] = cookie.trim().split("=");

    if (key === name) {
      return decodeURIComponent(value.join("="));
    }
  }

  return null;
};

// Authenticate every socket connection using the existing JWT cookie
const initializeChatSocket = (io) => {
  io.use(async (socket, next) => {
    try {
      const token = getCookie(socket.handshake.headers.cookie, "jwt");

      if (!token) {
        return next(new Error("Authentication required"));
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      const user = await User.findById(decoded.id).select(
        "_id username isVerified",
      );

      if (!user || !user.isVerified) {
        return next(new Error("Invalid user"));
      }

      socket.data.user = {
        id: user._id.toString(),
        username: user.username,
      };

      next();
    } catch (error) {
      next(new Error("Authentication failed"));
    }
  });

  io.on("connection", (socket) => {
    const currentUser = socket.data.user;

    console.log(`${currentUser.username} connected to group chat`);

    // Every authenticated user joins the same group
    socket.join(CHAT_ROOM);

    socket.emit("chat:connected", {
      user: currentUser,
    });

    // Load all previous messages
    socket.on("chat:history", async (callback) => {
      try {
        const messages = await Message.find().sort({ createdAt: 1 }).lean();

        if (typeof callback === "function") {
          callback({
            success: true,
            messages,
          });
        }
      } catch (error) {
        console.error("Chat history error:", error);

        if (typeof callback === "function") {
          callback({
            success: false,
            message: "Failed to load messages",
          });
        }
      }
    });

    // Send and permanently save a message
    socket.on("chat:send-message", async (data, callback) => {
      try {
        const content = data?.content?.trim();

        if (!content || content.length > 2000) {
          return callback?.({
            success: false,
            message: "Message must contain 1-2000 characters",
          });
        }

        const message = await Message.create({
          sender: currentUser.id,
          senderName: currentUser.username,
          content,
        });

        const savedMessage = {
          _id: message._id,
          sender: message.sender,
          senderName: message.senderName,
          content: message.content,
          createdAt: message.createdAt,
        };

        // Broadcast to everyone, including sender
        io.to(CHAT_ROOM).emit("chat:new-message", savedMessage);

        callback?.({
          success: true,
        });
      } catch (error) {
        console.error("Message sending error:", error);

        callback?.({
          success: false,
          message: "Failed to send message",
        });
      }
    });

    // Typing indicators
    socket.on("chat:typing", (data) => {
      socket.to(CHAT_ROOM).emit("chat:typing", {
        userId: currentUser.id,
        username: currentUser.username,
        isTyping: Boolean(data?.isTyping),
      });
    });

    socket.on("disconnect", () => {
      socket.to(CHAT_ROOM).emit("chat:typing", {
        userId: currentUser.id,
        username: currentUser.username,
        isTyping: false,
      });

      console.log(`${currentUser.username} disconnected`);
    });
  });
};

module.exports = initializeChatSocket;
