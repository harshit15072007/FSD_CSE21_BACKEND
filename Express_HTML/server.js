const express = require('express');
const app = express();
const fs = require("fs");

app.use(express.json());

app.get('/', (req, res) => {
    fs.readFile("./pages/home.html", "utf8", (err, data) => {
        if (err) {
            res.status(500).send('Error reading the file');
            return;
        }
        res.send(data);
    });
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});