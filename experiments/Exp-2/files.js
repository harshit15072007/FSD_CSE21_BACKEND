const fs = require("fs/promises");
const path = require("path");
const file = path.join(__dirname, "notes.txt");

async function run() {
  try {
    await fs.writeFile(file, "First note");
    console.log("Created file");

    console.log("Read:", await fs.readFile(file, "utf8"));

    await fs.appendFile(file, "\nSecond note");
    console.log("Updated:", await fs.readFile(file, "utf8"));

    await fs.unlink(file);
    console.log("Deleted file");
  } catch (error) {
    console.log("File error:", error.message);
  }
}

run();
