import { useState } from "react";
import { useLocation } from "react-router-dom";
import Chatbot from "./Chatbot";

function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  if (location.pathname.endsWith("/chatbot")) {
    return null;
  }

  return (
    <>
      {isOpen && (
        <div className="floating-chat-popover">
          <Chatbot isFloating onClose={() => setIsOpen(false)} />
        </div>
      )}

      <button
        type="button"
        className="floating-chat-launcher"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close Smart Campus AI" : "Open Smart Campus AI"}
        title={isOpen ? "Close Chat" : "Chat with Smart Campus AI"}
      >
        <i className={`fa ${isOpen ? "fa-times" : "fa-comments"}`} aria-hidden="true"></i>
      </button>
    </>
  );
}

export default FloatingChatbot;
