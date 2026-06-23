import React, { useState } from "react";

const Chatbot = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hi 👋 I am your assistant. Ask me how to use this app!", from: "bot" }
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input) return;

    const userMsg = { text: input, from: "user" };

    let botReply = "I can help you navigate loans, insurance & jobs sections.";

    if (input.toLowerCase().includes("loan")) {
      botReply = "Go to Loans section → choose Bank, Home, Personal loans.";
    } else if (input.toLowerCase().includes("insurance")) {
      botReply = "Go to Insurance → select Medical or Disability plans.";
    } else if (input.toLowerCase().includes("job")) {
      botReply = "Go to Jobs section → IT, Govt jobs, UPSC, TNPSC.";
    }

    setMessages([...messages, userMsg, { text: botReply, from: "bot" }]);
    setInput("");
  };

  return (
    <div>
      {/* Chat Button */}
      <button
        onClick={() => setOpen(!open)}
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          padding: "10px",
          borderRadius: "50%",
          background: "#007bff",
          color: "white",
          border: "none",
          cursor: "pointer"
        }}
      >
        💬
      </button>

      {/* Chat Box */}
      {open && (
        <div
          style={{
            position: "fixed",
            bottom: "80px",
            right: "20px",
            width: "280px",
            height: "350px",
            background: "white",
            border: "1px solid #ccc",
            borderRadius: "10px",
            display: "flex",
            flexDirection: "column"
          }}
        >
          <div style={{ flex: 1, overflowY: "auto", padding: "10px" }}>
            {messages.map((msg, i) => (
              <div
                key={i}
                style={{
                  textAlign: msg.from === "user" ? "right" : "left",
                  margin: "5px 0"
                }}
              >
                {msg.text}
              </div>
            ))}
          </div>

          <div style={{ display: "flex" }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              style={{ flex: 1 }}
              placeholder="Ask me..."
            />
            <button onClick={sendMessage}>Send</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chatbot;