import React, { useState, useEffect, useRef } from "react";
import { toast } from "react-toastify";
import { AI_BASEURL, AI_CHAT } from "../../endPoints";
import "./Chatbot.css";

const QUICK_PROMPTS = [
  "What upcoming events are scheduled?",
  "How do I register for a competition?",
  "How can I submit a complaint?",
  "Tell me about campus resources",
];

const formatTime = (date) =>
  new Date(date).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

const Chatbot = ({ isFloating = false, onClose }) => {
  const userName = localStorage.getItem("name") || "You";
  const initialMessage = {
    role: "assistant",
    content:
      "Hello! Welcome to Smart Campus AI. Ask me anything about campus events, competitions, resources, notices, or complaints.",
    time: formatTime(new Date()),
  };

  const [messages, setMessages] = useState([initialMessage]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessageText = async (text) => {
    const userMessage = text.trim();
    if (!userMessage || loading) return;

    const token = localStorage.getItem("token");
    if (!token) {
      toast.info("Please login first to chat with Smart Campus AI.");
      return;
    }

    setMessages((prev) => [
      ...prev,
      { role: "user", content: userMessage, time: formatTime(new Date()) },
    ]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch(`${AI_BASEURL}${AI_CHAT}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
        body: JSON.stringify({ message: userMessage }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Unable to get AI response");
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply || "No response received.",
          time: formatTime(new Date()),
        },
      ]);
    } catch (error) {
      console.error("Chatbot Error:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: error.message || "Something went wrong. Please try again.",
          time: formatTime(new Date()),
          isError: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessageText(input);
  };

  const handleClear = () => {
    setMessages([
      {
        ...initialMessage,
        time: formatTime(new Date()),
      },
    ]);
  };

  const handleCopy = (content, idx) => {
    navigator.clipboard?.writeText(content);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1500);
  };

  const chatCard = (
    <div className={`smart-chatbot ${isFloating ? "smart-chatbot-floating" : ""}`}>
      {/* Header */}
      <div className="smart-chat-header">
        <div className="chat-header-left">
          <div className="chat-bot-avatar">
            <i className="fa fa-robot" aria-hidden="true"></i>
          </div>
          <div>
            <h3>Smart Campus AI</h3>
            <small>EduSphere Virtual Assistant</small>
          </div>
        </div>

        <div className="chat-header-right">
          <span className="chat-online">
            <span className="online-dot"></span> Online
          </span>
          <button
            type="button"
            className="chat-clear-btn"
            onClick={handleClear}
            title="Reset conversation"
          >
            <i className="fa fa-rotate-right"></i> Clear
          </button>
          {isFloating && onClose && (
            <button
              type="button"
              className="chat-close-btn"
              onClick={onClose}
              aria-label="Close chat"
              title="Close chat"
            >
              <i className="fa fa-times"></i>
            </button>
          )}
        </div>
      </div>

      {/* Messages */}
      <div className="smart-chat-body">
        {messages.map((msg, index) => {
          const isUser = msg.role === "user";
          return (
            <div
              key={index}
              className={`chat-message ${isUser ? "chat-user" : "chat-ai"}`}
            >
              {!isUser && (
                <div className="msg-avatar msg-avatar-ai">
                  <i className="fa fa-robot"></i>
                </div>
              )}

              <div className="msg-bubble-wrap">
                <div
                  className={`chat-message-content ${
                    msg.isError ? "chat-error-bubble" : ""
                  }`}
                >
                  {msg.content}
                </div>
                <div className="msg-meta">
                  <span>{isUser ? userName : "Campus AI"}</span>
                  <span>•</span>
                  <span>{msg.time}</span>
                  {!isUser && !msg.isError && (
                    <button
                      type="button"
                      className="msg-copy-btn"
                      onClick={() => handleCopy(msg.content, index)}
                      title="Copy response"
                    >
                      {copiedIdx === index ? "Copied" : "Copy"}
                    </button>
                  )}
                </div>
              </div>

              {isUser && (
                <div className="msg-avatar msg-avatar-user">
                  {userName.charAt(0).toUpperCase()}
                </div>
              )}
            </div>
          );
        })}

        {loading && (
          <div className="chat-message chat-ai">
            <div className="msg-avatar msg-avatar-ai">
              <i className="fa fa-robot"></i>
            </div>
            <div className="msg-bubble-wrap">
              <div className="chat-message-content typing-bubble">
                <span className="typing-dot"></span>
                <span className="typing-dot"></span>
                <span className="typing-dot"></span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Suggestion Chips */}
      <div className="chat-suggestions">
        {QUICK_PROMPTS.map((prompt) => (
          <button
            key={prompt}
            type="button"
            className="suggestion-chip"
            disabled={loading}
            onClick={() => sendMessageText(prompt)}
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Input Bar */}
      <form className="smart-chat-input" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Ask anything about events, competitions, resources..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={loading}
        />

        <button
          type="submit"
          className="chat-send-btn"
          disabled={loading || !input.trim()}
        >
          <span>Send</span>
          <i className="fa fa-paper-plane"></i>
        </button>
      </form>
    </div>
  );

  if (isFloating) {
    return chatCard;
  }

  return (
    <>
      <div className="page-heading">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="header-text">
                <h2>Smart Campus AI</h2>
                <p>24/7 intelligent assistant for students, faculty, and administration</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="chatbot-page-section">
        <div className="container">{chatCard}</div>
      </div>
    </>
  );
};

export default Chatbot;
