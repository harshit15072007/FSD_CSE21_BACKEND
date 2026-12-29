const { MongoClient } = require("mongodb");

async function run() {
  const client = new MongoClient(process.env.MONGO_URI || "mongodb://127.0.0.1:27017");
  try {
    await client.connect();
    const students = client.db("studentDB").collection("students");

    // Run with "insert" once to add the five sample records.
    if (process.argv[2] === "insert") {
      const records = [
        { name: "Aman", course: "CSE" },
        { name: "Neha", course: "IT" },
        { name: "Riya", course: "CSE" },
        { name: "Rahul", course: "ECE" },
        { name: "Priya", course: "IT" }
      ];
      const result = await students.insertMany(records);
      console.log("Inserted:", result.insertedCount);
    }

    const allStudents = await students.find().toArray();
    console.log(allStudents);
  } catch (error) {
    console.log("MongoDB error:", error.message);
    process.exitCode = 1;
  } finally {
    await client.close();
  }
}

run();
