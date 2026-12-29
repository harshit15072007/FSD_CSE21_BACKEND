const http = require("http");

// Store a small list in memory for this example.
let students = [{ id: 1, name: "Aman" }];
let nextId = 2;

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");
  function reply(status, data) {
    res.writeHead(status);
    res.end(JSON.stringify(data));
  }

  if (req.url === "/students" && req.method === "GET") {
    return reply(200, students);
  }

  const parts = req.url.split("/");
  const match = parts.length === 3 && parts[1] === "students" && /^\d+$/.test(parts[2]);
  const id = match ? Number(parts[2]) : null;
  const student = students.find((item) => item.id === id);

  if (req.method === "DELETE" && match) {
    if (!student) return reply(404, { message: "Student not found" });
    students = students.filter((item) => item.id !== id);
    return reply(200, { message: "Student deleted" });
  }

  if ((req.method === "POST" && req.url === "/students") ||
      (req.method === "PUT" && match)) {
    if (req.method === "PUT" && !student) {
      return reply(404, { message: "Student not found" });
    }
    let body = "";
    req.on("data", (chunk) => body += chunk.toString());
    req.on("end", () => {
      try {
        const data = JSON.parse(body);
        if (typeof data.name !== "string" || !data.name.trim()) {
          return reply(400, { message: "Name is required" });
        }
        if (req.method === "POST") {
          const newStudent = { id: nextId++, name: data.name };
          students.push(newStudent);
          reply(201, newStudent);
        } else {
          student.name = data.name;
          reply(200, student);
        }
      } catch {
        reply(400, { message: "Invalid JSON" });
      }
    });
    return;
  }

  reply(404, { message: "Route not found" });
});

server.listen(3000, () => console.log("Server running on port 3000"));
