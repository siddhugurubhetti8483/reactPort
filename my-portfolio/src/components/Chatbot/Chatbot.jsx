import { useState, useRef, useEffect } from "react";
import { chatbotResponses, personalInfo } from "../../data/portfolioData";
import "./Chatbot.css";

const getResponse = (message) => {
  const lower = message.toLowerCase();
  const match = chatbotResponses.find((r) =>
    r.keywords.some((kw) => lower.includes(kw)),
  );
  return match
    ? match.response
    : "I'm a simple chatbot. For more details, check the relevant sections or contact me directly.";
};

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      text: "Hi, I'm Siddharam, thanks for visiting my portfolio! How can I help you?",
      isUser: false,
    },
  ]);
  const [inputVal, setInputVal] = useState("");
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    const text = inputVal.trim();
    if (!text) return;

    setMessages((prev) => [...prev, { text, isUser: true }]);
    setInputVal("");

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { text: getResponse(text), isUser: false },
      ]);
    }, 500);
  };

  return (
    <>
      {/* Fixed Resume Download Button */}
      {/* <a
        href={personalInfo.resumeUrl}
        className="fixed-resume-btn"
        download
        aria-label="Download Resume"
        title="Download Resume"
      >
        <i className="fas fa-download"></i>
      </a> */}

      {/* Chatbot Window */}
      <div
        className={`chatbot-window${isOpen ? " open" : ""}`}
        aria-hidden={!isOpen}
      >
        <div className="chatbot-header">
          <h3>Chat with me</h3>
          <button
            className="chatbot-close"
            onClick={() => setIsOpen(false)}
            aria-label="Close chatbot"
          >
            <i className="fas fa-times"></i>
          </button>
        </div>

        <div className="chatbot-messages">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`chat-message ${msg.isUser ? "user" : "bot"}`}
            >
              {msg.text}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className="chatbot-input-row">
          <input
            type="text"
            placeholder="Type your message..."
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            aria-label="Chat input"
          />
          <button onClick={handleSend} aria-label="Send message">
            <i className="fas fa-paper-plane"></i>
          </button>
        </div>
      </div>

      {/* Toggle Button */}
      <button
        className="chatbot-toggle"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Toggle Chatbot"
        title="Chat with me"
      >
        <i
          className={`fa-regular ${isOpen ? "fa-comments" : "fa-comments"}`}
        ></i>
      </button>
    </>
  );
};

export default Chatbot;
