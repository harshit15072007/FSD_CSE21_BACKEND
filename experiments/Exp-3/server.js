const http = require("http");
const messages = [];

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.method === "GET" && req.url === "/") {
    res.writeHead(200);
    res.end(JSON.stringify({ message: "Home page" }));
  } else if (req.method === "GET" && req.url === "/messages") {
    res.writeHead(200);
    res.end(JSON.stringify(messages));
  } else if (req.method === "POST" && req.url === "/messages") {
    let body = "";
    req.on("data", (chunk) => body += chunk.toString());
    req.on("end", () => {
      try {
        const data = JSON.parse(body);
        if (typeof data.message !== "string" || !data.message.trim()) {
          res.writeHead(400);
          return res.end(JSON.stringify({ message: "Message is required" }));
        }
        messages.push(data.message);
        res.writeHead(201);
        res.end(JSON.stringify({ message: "Message added" }));
      } catch {
        res.writeHead(400);
        res.end(JSON.stringify({ message: "Invalid JSON" }));
      }
    });
  } else if (req.url === "/") {
    res.writeHead(405);
    res.end(JSON.stringify({ message: "Method not allowed" }));
  } else {
    res.writeHead(404);
    res.end(JSON.stringify({ message: "Page not found" }));
  }
});

server.listen(3000, () => console.log("Server running on port 3000"));
