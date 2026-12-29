const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use("/files", express.static("files"));

app.listen(6000, () => {
    console.log("Server is running on port 6000");
});