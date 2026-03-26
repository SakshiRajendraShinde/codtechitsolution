const WebSocket = require("ws");

const wss = new WebSocket.Server({ port: 8080 });

let messages = [];

wss.on("connection", (ws) => {
  console.log("New user connected");
 
  ws.send(JSON.stringify({ type: "history", data: messages }));

  ws.on("message", (message) => {
    const msgData = JSON.parse(message);

    if (msgData.type === "message") {
      messages.push(msgData.data);

   
      wss.clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
          client.send(JSON.stringify({ type: "message", data: msgData.data }));
        }
      });
    }
  });

  ws.on("close", () => {
    console.log("User disconnected");
  });
});

console.log("WebSocket Server running on ws://localhost:8080");