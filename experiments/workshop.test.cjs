const { spawn } = require("child_process");
const assert = require("assert");

async function testServer(folder, check) {
  const child = spawn(process.execPath, [folder + "/server.js"], {
    cwd: __dirname,
    stdio: ["ignore", "pipe", "pipe"]
  });
  try {
    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error("Startup timeout")), 8000);
      child.stdout.once("data", () => { clearTimeout(timer); resolve(); });
      child.once("exit", (code) => { clearTimeout(timer); reject(new Error("Exited " + code)); });
      child.stderr.on("data", (data) => console.error(data.toString()));
    });
    await check();
    console.log(folder + " passed");
  } finally {
    child.kill();
    await new Promise((resolve) => child.exitCode !== null ? resolve() : child.once("exit", resolve));
  }
}

const base = "http://127.0.0.1:3000";
async function main() {
  await testServer("Exp-3", async () => {
    assert.equal((await fetch(base)).status, 200);
    assert.equal((await fetch(base + "/messages", {
      method: "POST",
      body: JSON.stringify({ message: "Hello" })
    })).status, 201);
    assert.equal((await fetch(base + "/missing")).status, 404);
  });
  await testServer("Exp-4", async () => {
    const response = await fetch(base + "/graphql", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ query: "{ students { id name } }" })
    });
    assert.equal((await response.json()).data.students.length, 2);
  });
  await testServer("Exp-5", async () => {
    const send = (method, path, name) => fetch(base + path, {
      method,
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name })
    });
    assert.equal((await send("POST", "/students", "Neha")).status, 201);
    assert.equal((await send("PUT", "/students/2", "Riya")).status, 200);
    assert.equal((await fetch(base + "/students/2", { method: "DELETE" })).status, 200);
    assert.equal((await (await fetch(base + "/students")).json()).length, 1);
  });
  await testServer("Exp-6", async () => {
    for (const path of ["/", "/about", "/contact"]) {
      assert.equal((await fetch(base + path)).status, 200);
    }
  });
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
