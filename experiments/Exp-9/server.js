const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");

const app = express();
app.use(express.json());

const client = new MongoClient(process.env.MONGO_URI || "mongodb://127.0.0.1:27017");
let students;

app.post("/students", async (req, res) => {
  const { name, course } = req.body || {};
  if (typeof name !== "string" || !name.trim() ||
      typeof course !== "string" || !course.trim()) {
    return res.status(400).json({ message: "Name and course are required" });
  }
  const student = { name: name.trim(), course: course.trim() };
  const result = await students.insertOne(student);
  res.status(201).json({ ...student, _id: result.insertedId });
});

app.get("/students", async (req, res) => {
  res.json(await students.find().toArray());
});

app.put("/students/:id", async (req, res) => {
  if (!ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ message: "Invalid student ID" });
  }
  const { name, course } = req.body || {};
  if (typeof name !== "string" || !name.trim() ||
      typeof course !== "string" || !course.trim()) {
    return res.status(400).json({ message: "Name and course are required" });
  }
  const result = await students.findOneAndUpdate(
    { _id: new ObjectId(req.params.id) },
    { $set: { name: name.trim(), course: course.trim() } },
    { returnDocument: "after" }
  );
  if (!result) return res.status(404).json({ message: "Student not found" });
  res.json(result);
});

app.delete("/students/:id", async (req, res) => {
  if (!ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ message: "Invalid student ID" });
  }
  const result = await students.deleteOne({ _id: new ObjectId(req.params.id) });
  if (!result.deletedCount) return res.status(404).json({ message: "Student not found" });
  res.json({ message: "Student deleted" });
});

app.use((error, req, res, next) => {
  console.log(error.message);
  res.status(error.status || 500).json({ message: "Request could not be completed" });
});

async function start() {
  try {
    await client.connect();
    students = client.db("studentDB").collection("students");
    const port = process.env.PORT || 3000;
    app.listen(port, () => console.log("Server running on port " + port));
  } catch (error) {
    console.log("MongoDB connection error:", error.message);
    process.exitCode = 1;
    await client.close();
  }
}

start();
