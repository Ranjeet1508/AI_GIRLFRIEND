export default function Message({ text, sender }) {
  return (
    <div
      className={`message ${
        sender === "user" ? "user-message" : "ai-message"
      }`}>
      {sender === "ai" && (
        <div className="ai-avatar">
          <div className="avatar-pulse"></div>
        </div>
      )}
      <div className="message-content">{text}</div>
      {sender === "user" && (
        <div className="message-time">
          {new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </div>
      )}
    </div>
  );
}
