const EventEmitter = require("events");
const button = new EventEmitter();

// These listeners work like click listeners on a button.
button.on("click", () => console.log("Button clicked"));
button.once("click", () => console.log("This runs only once"));

button.emit("click");
button.emit("click");
