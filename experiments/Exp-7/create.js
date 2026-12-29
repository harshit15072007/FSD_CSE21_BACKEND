const { MongoClient } = require("mongodb");

async function createCollection() {
  const client = new MongoClient(process.env.MONGO_URI || "mongodb://127.0.0.1:27017");
  try {
    await client.connect();
    const db = client.db("studentDB");
    const collections = await db.listCollections({ name: "students" }).toArray();
    if (collections.length === 0) {
      await db.createCollection("students");
      console.log("students collection created");
    } else {
      console.log("students collection already exists");
    }
  } catch (error) {
    console.log("MongoDB error:", error.message);
    process.exitCode = 1;
  } finally {
    await client.close();
  }
}

createCollection();
