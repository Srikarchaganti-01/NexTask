import { useCallback, useEffect, useRef, useState } from "react";
import { createChatSocket } from "../Services/chatSocket";
import { useNavigate } from "react-router-dom";

const formatTime = (date) => {
  return new Date(date).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
};

const formatDate = (date) => {
  return new Date(date).toLocaleDateString([], {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const GroupChat = () => {
  const navigate = useNavigate();
  const [socket, setSocket] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [typingUsers, setTypingUsers] = useState([]);
  const [connected, setConnected] = useState(false);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const bottomRef = useRef(null);
  const typingTimer = useRef(null);
  const typingActive = useRef(false);
  const messagesRef = useRef([]);

  const updateMessages = useCallback((updater) => {
    setMessages((previous) => {
      const next = typeof updater === "function" ? updater(previous) : updater;

      messagesRef.current = next;
      return next;
    });
  }, []);

  useEffect(() => {
    const chatSocket = createChatSocket();

    setSocket(chatSocket);

    chatSocket.on("connect", () => {
      setConnected(true);
      setError("");

      chatSocket.emit("chat:history", (response) => {
        if (response?.success) {
          updateMessages(response.messages);
          setLoading(false);
        } else {
          setError(response?.message || "Failed to load messages");
          setLoading(false);
        }
      });
    });

    chatSocket.on("chat:connected", (data) => {
      setCurrentUser(data.user);
    });

    chatSocket.on("connect_error", (err) => {
      setConnected(false);
      setLoading(false);
      setError(
        err.message === "Authentication required" ||
          err.message === "Authentication failed"
          ? "Authentication failed. Please log in again."
          : "Unable to connect to the chat server.",
      );
    });

    chatSocket.on("disconnect", () => {
      setConnected(false);
      setTypingUsers([]);
      typingActive.current = false;
      setLoading(true);
    });

    chatSocket.on("chat:new-message", (message) => {
      updateMessages((previous) => {
        if (previous.some((item) => item._id === message._id)) {
          return previous;
        }

        return [...previous, message];
      });
    });

    chatSocket.on("chat:typing", (data) => {
      setTypingUsers((previous) => {
        const filtered = previous.filter((user) => user.userId !== data.userId);

        if (data.isTyping) {
          return [
            ...filtered,
            {
              userId: data.userId,
              username: data.username,
            },
          ];
        }

        return filtered;
      });
    });

    chatSocket.connect();

    return () => {
      clearTimeout(typingTimer.current);
      chatSocket.disconnect();
      chatSocket.removeAllListeners();
    };
  }, [updateMessages]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, typingUsers]);

  const stopTyping = useCallback(() => {
    if (typingActive.current && socket?.connected) {
      socket.emit("chat:typing", {
        isTyping: false,
      });
    }

    typingActive.current = false;
    clearTimeout(typingTimer.current);
  }, [socket]);

  const handleInput = (value) => {
    setInput(value);

    if (!socket?.connected) return;

    if (value.trim()) {
      if (!typingActive.current) {
        typingActive.current = true;

        socket.emit("chat:typing", {
          isTyping: true,
        });
      }

      clearTimeout(typingTimer.current);

      typingTimer.current = setTimeout(() => {
        stopTyping();
      }, 1000);
    } else {
      stopTyping();
    }
  };

  const handleSend = (e) => {
    e.preventDefault();

    const content = input.trim();

    if (!content || !socket?.connected || sending) return;

    setSending(true);
    stopTyping();

    socket.emit("chat:send-message", { content }, (response) => {
      setSending(false);

      if (response?.success) {
        setInput("");
        setError("");
      } else {
        setError(response?.message || "Message sending failed");
      }
    });
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend(e);
    }
  };

  return (
    <div className="min-h-screen max-w-full bg-[#f4f5f7] p-3 sm:p-6">
      <div className="mx-auto flex h-[calc(100dvh-24px)] max-w-full flex-col overflow-hidden rounded-2xl  bg-white shadow-2xl sm:h-[calc(100dvh-48px)]">
        <header className="flex items-center justify-between border-b border-gray-200 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div>
              <h1
                onClick={() => navigate(`/home`)}
                className="text-lg font-bold uppercase tracking-[0.2em] text-gray-400 hover:text-gray-950 cursor-pointer"
              >
                NexTask Community
              </h1>
              <p className="text-sm text-gray-500">Global Team Chat</p>
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="mt-4 flex items-center gap-2 text-sm text-gray-500 transition hover:text-black"
              >
                <span>←</span> Back
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto bg-[#fafafa] px-3 py-5 sm:px-6">
          {loading && (
            <div className="py-10 text-center text-sm text-gray-500">
              Loading messages...
            </div>
          )}

          {!loading && messages.length === 0 && (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-3 text-4xl">#</div>
              <h2 className="font-semibold text-gray-800">
                Welcome to the group!
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Start the conversation.
              </p>
            </div>
          )}

          {!loading &&
            messages.map((message, index) => {
              const isOwn = message.sender === currentUser?.id;

              const previousMessage = messages[index - 1];

              const showDate =
                !previousMessage ||
                formatDate(previousMessage.createdAt) !==
                  formatDate(message.createdAt);

              return (
                <div key={message._id}>
                  {showDate && (
                    <div className="my-5 text-center">
                      <span className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-500">
                        {formatDate(message.createdAt)}
                      </span>
                    </div>
                  )}

                  <div
                    className={`mb-4 flex ${
                      isOwn ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[85%] sm:max-w-[70%] ${
                        isOwn ? "items-end" : "items-start"
                      } flex flex-col`}
                    >
                      {!isOwn && (
                        <span className="mb-1 ml-1 text-xs font-semibold text-gray-600">
                          {message.senderName}
                        </span>
                      )}

                      <div
                        className={`rounded-2xl px-4 py-3 ${
                          isOwn
                            ? "rounded-br-sm bg-gray-600 text-white"
                            : "rounded-bl-sm border border-gray-200 bg-white text-gray-800"
                        }`}
                      >
                        <p className="whitespace-pre-wrap wrap-break-word text-sm">
                          {message.content}
                        </p>

                        <p
                          className={`mt-1 text-right text-[10px] ${
                            isOwn ? "text-gray-100" : "text-gray-400"
                          }`}
                        >
                          {formatTime(message.createdAt)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

          {typingUsers.length > 0 && (
            <div className="mb-3 text-xs text-gray-500">
              {typingUsers.length === 1
                ? `${typingUsers[0].username} is typing...`
                : `${typingUsers.map((u) => u.username).join(", ")} are typing...`}
            </div>
          )}

          <div ref={bottomRef} />
        </main>

        {error && (
          <div className="border-t border-red-100 bg-red-50 px-4 py-2 text-sm text-red-600">
            {error}
          </div>
        )}

        <footer className="border-t border-gray-200 bg-white p-3 sm:p-5">
          <form onSubmit={handleSend} className="flex items-end gap-2">
            <textarea
              value={input}
              onChange={(e) => handleInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={
                connected ? "Write a message..." : "Connecting to chat..."
              }
              disabled={!connected || loading}
              maxLength={2000}
              rows={1}
              className="max-h-32 min-h-12 flex-1 resize-y rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-gray-500 focus:bg-white disabled:cursor-not-allowed disabled:opacity-60"
            />

            <button
              type="submit"
              disabled={!connected || loading || !input.trim() || sending}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gray-600 text-xl text-white transition hover:bg-gray-700 disabled:cursor-not-allowed disabled:bg-gray-300"
              aria-label="Send message"
            >
              ➤
            </button>
          </form>

          <p className="mt-2 text-start text-[10px] text-gray-400">
            Press Enter to send · Shift + Enter for a new line
          </p>
        </footer>
      </div>
    </div>
  );
};

export default GroupChat;
