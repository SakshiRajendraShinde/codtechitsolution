const { useState, useEffect, useRef } = React;

function ChatApp() {
  const [name, setName] = useState("");
  const [isJoined, setIsJoined] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const ws = useRef(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (isJoined) {
      ws.current = new WebSocket("ws://localhost:8080");

      ws.current.onmessage = (event) => {
        const msgData = JSON.parse(event.data);

        if (msgData.type === "history") {
          setMessages(msgData.data);
        }

        if (msgData.type === "message") {
          setMessages((prev) => [...prev, msgData.data]);
        }
      };
    }
  }, [isJoined]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function joinChat() {
    if (name.trim() === "") {
      alert("Enter your name!");
      return;
    }
    setIsJoined(true);
  }

  function sendMessage() {
    if (message.trim() === "") return;

    const newMsg = {
      user: name,
      text: message,
      time: new Date().toLocaleTimeString()
    };

    ws.current.send(JSON.stringify({ type: "message", data: newMsg }));
    setMessage("");
  }

  if (!isJoined) {
    return (
      <div className="chat-container">
        <div className="header">CodTech Chat App 💬</div>

        <div style={{ padding: "30px", textAlign: "center" }}>
          <h2>Join Chat</h2>
          <input
            style={{
              padding: "12px",
              width: "80%",
              borderRadius: "8px",
              border: "none",
              outline: "none"
            }}
            type="text"
            placeholder="Enter your name..."
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <br /><br />

          <button
            style={{
              padding: "12px 20px",
              background: "#8b5cf6",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              color: "white"
            }}
            onClick={joinChat}
          >
            Join 🚀
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="chat-container">
      <div className="header">CodTech Real-Time Chat 💬</div>

      <div className="messages">
        {messages.map((msg, index) => (
          <div className="message" key={index}>
            <strong>{msg.user}</strong>: {msg.text}
            <div className="time">{msg.time}</div>
          </div>
        ))}
        <div ref={messagesEndRef}></div>
      </div>

      <div className="input-box">
        <input
          type="text"
          placeholder="Type your message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<ChatApp />);