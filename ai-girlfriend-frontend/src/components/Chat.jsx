import { useState, useRef, useEffect } from "react";
import axios from "axios";
import Message from "./Message";
import TypingIndicator from "./TypingIndicator";
import { IoSend } from "react-icons/io5";

export default function Chat() {
  const [messages, setMessages] = useState([
    { text: "Hey love! 😊 What's on your mind today?", sender: "ai" },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const newMessage = { text: input, sender: "user" };
    setMessages([...messages, newMessage]);
    setInput("");
    setIsTyping(true);

    try {
      // Replace with your backend API call
      const { data } = await axios.post(
        "http://localhost:8080/api/chat",
        { message: input },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      setMessages(prev => [...prev, { text: data.reply, sender: 'ai' }]);
    } catch (error) {
      console.error("Error:", error);
      setMessages((prev) => [
        ...prev,
        {
          text: "Sorry, I couldn't connect to the server",
          sender: "ai",
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h1>AI Girlfriend 💖</h1>
      </div>

      <div className="messages-container">
        {messages.map((msg, i) => (
          <Message key={i} text={msg.text} sender={msg.sender} />
        ))}
        {isTyping && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      <div className="input-area">
        <input
          type="text"
          className="chat-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleSend()}
          placeholder="Type a message..."
        />
        <button className="send-button" onClick={handleSend}>
          <IoSend size={20} />
        </button>
      </div>
    </div>
  );
}
