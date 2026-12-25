
import React, { useState, useEffect, useRef } from "react";
// import { BASEURL, getToken } from "../endPoints";
import { AI_BASEURL,AI_CHAT } from "../../endPoints";
import "./Chatbot.css";

const Chatbot = () => {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hello! Welcome to Smart Campus AI. How can I help you?"
    }
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  }, [messages, loading]);


const sendMessage = async (e) => {
  e.preventDefault();

  if (!input.trim() || loading) return;

  const userMessage = input.trim();
  const token = localStorage.getItem("token");

  if (!token) {
    alert("Please login first!");
    return;
  }

  setMessages((prev) => [
    ...prev,
    { role: "user", content: userMessage }
  ]);

  setInput("");
  setLoading(true);

  try {
    const response = await fetch(`${AI_BASEURL}${AI_CHAT}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": token
      },
      body: JSON.stringify({
        message: userMessage
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to get AI response");
    }

    setMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        content: data.reply || "No response received."
      }
    ]);

  } catch (error) {
    console.error("Chatbot Error:", error);

    setMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        content: error.message || "Something went wrong!"
      }
    ]);

  } finally {
    setLoading(false);
  }
};


  return (
    <div className="smart-chatbot">

      <div className="smart-chat-header">
        <div>
          <h3>🤖 Smart Campus AI</h3>
          <small>Your College Assistant</small>
        </div>
        <span className="chat-online">● Online</span>
      </div>

      <div className="smart-chat-body">

        {messages.map((msg, index) => (
          <div
            key={index}
            className={`chat-message ${
              msg.role === "user" ? "chat-user" : "chat-ai"
            }`}
          >
            <div className="chat-message-content">
              {msg.content}
            </div>
          </div>
        ))}

        {loading && (
          <div className="chat-message chat-ai">
            <div className="chat-message-content">
              AI is thinking...
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />

      </div>

      <form className="smart-chat-input" onSubmit={sendMessage}>
        <input
          type="text"
          placeholder="Ask something about your college..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={loading}
        />

        <button type="submit" disabled={loading || !input.trim()}>
          Send ➤
        </button>
      </form>

    </div>
  );
};

export default Chatbot;
