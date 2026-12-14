
import { useState, useEffect, useRef } from "react";
import {
  Bot,
  X,
  Send,
  MessageCircle,
  RotateCcw,
} from "lucide-react";

import { chatbotData, quickQuestions } from "./chatbotData";
import "./Chatbot.css";

// Improved keyword matching function
function getBotResponse(message) {
  const normalizedMessage = message
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();

  const matches = chatbotData
    .map((item) => {
      const matchedKeywords = item.keywords.filter((keyword) => {
        const normalizedKeyword = keyword
          .toLowerCase()
          .replace(/[^\p{L}\p{N}\s]/gu, " ")
          .replace(/\s+/g, " ")
          .trim();

        return ` ${normalizedMessage} `.includes(
          ` ${normalizedKeyword} `
        );
      });

      const score = matchedKeywords.reduce(
        (total, keyword) => total + keyword.length,
        0
      );

      return {
        item,
        score,
      };
    })
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score);

  return matches.length
    ? matches[0].item.answer
    : "I'm sorry, I couldn't understand your question. Please contact our team at 9956124390 or info@axisitinfo.com.";
}

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");

  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Hello! 👋 Welcome to Axis IT Solution. How can I help you today?",
    },
  ]);

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isOpen]);

  // Send message
  const sendMessage = (text = input) => {
    const userMessage = text.trim();

    if (!userMessage) return;

    const botResponse = getBotResponse(userMessage);

    setMessages((previous) => [
      ...previous,
      {
        role: "user",
        text: userMessage,
      },
      {
        role: "bot",
        text: botResponse,
      },
    ]);

    setInput("");
  };

  // Reset chat
  const resetChat = () => {
    setMessages([
      {
        role: "bot",
        text: "Hello! 👋 Welcome to Axis IT Solution. How can I help you today?",
      },
    ]);
  };

  return (
    <div className="axis-chatbot">

      {!isOpen && (
        <button
          className="chatbot-toggle"
          onClick={() => setIsOpen(true)}
          aria-label="Open chatbot"
        >
          <MessageCircle size={27} />
          <span className="chatbot-online-dot" />
        </button>
      )}

      {isOpen && (
        <div className="chatbot-window">

          {/* Header */}
          <div className="chatbot-header">
            <div className="chatbot-brand">

              <div className="chatbot-avatar">
                <Bot size={25} />
              </div>

              <div>
                <h3>Axis IT Assistant</h3>
                <span>
                  <i /> Online | Here to help
                </span>
              </div>

            </div>

            <div className="chatbot-actions">

              <button
                onClick={resetChat}
                title="Reset Chat"
                aria-label="Reset chat"
              >
                <RotateCcw size={17} />
              </button>

              <button
                onClick={() => setIsOpen(false)}
                title="Close Chat"
                aria-label="Close chat"
              >
                <X size={20} />
              </button>

            </div>
          </div>

          {/* Messages */}
          <div className="chatbot-messages">

            {messages.map((message, index) => (
              <div
                key={index}
                className={`chat-message ${message.role}`}
              >

                {message.role === "bot" && (
                  <div className="message-avatar">
                    <Bot size={17} />
                  </div>
                )}

                <div className="message-content">
                  {message.text}
                </div>

              </div>
            ))}

            <div ref={bottomRef} />

          </div>

          {/* Quick Questions */}
          {messages.length === 1 && (
            <div className="chatbot-quick-questions">

              <p>QUICK QUESTIONS</p>

              {quickQuestions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => sendMessage(question)}
                >
                  {question}
                </button>
              ))}

            </div>
          )}

          {/* Input */}
          <form
            className="chatbot-input-area"
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
          >

            <input
              type="text"
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              aria-label="Type your message"
            />

            <button
              type="submit"
              disabled={!input.trim()}
              aria-label="Send message"
            >
              <Send size={19} />
            </button>

          </form>

          <div className="chatbot-footer">
            Powered by Axis IT Solution
          </div>

        </div>
      )}

    </div>
  );
}

export default Chatbot;
