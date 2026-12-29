const EventEmitter = require("events");

class Greeting extends EventEmitter {}

const greeting = new Greeting();

greeting.on("greet", (name) => {
  console.log("Hello " + name);
});

greeting.on("exit", () => {
  console.log("Goodbye!");
});

greeting.emit("greet", "Harshit");
greeting.emit("exit");
