const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();

function servePage(file, res) {
  fs.readFile(path.join(__dirname, file), "utf8", (error, data) => {
    if (error) return res.status(500).send("Could not read page");
    res.type("html").send(data);
  });
}

app.get("/", (req, res) => servePage("home.html", res));
app.get("/about", (req, res) => servePage("about.html", res));
app.get("/contact", (req, res) => servePage("contact.html", res));

app.listen(3000, () => console.log("Server running on port 3000"));
