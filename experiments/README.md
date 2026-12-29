# FSD Workshop Experiments

Run commands from this folder unless a different folder is mentioned. Install Node.js first, then run `npm install` here for the shared dependencies.

| Folder | Run |
| --- | --- |
| Exp-1 | `node Exp-1/events.js`, `node Exp-1/dom.js`, `node Exp-1/loop.js` |
| Exp-2 | `node Exp-2/files.js` |
| Exp-3 | `node Exp-3/server.js` |
| Exp-4 | `node Exp-4/server.js` |
| Exp-5 | `node Exp-5/server.js` |
| Exp-6 | `node Exp-6/server.js` |
| Exp-7 | `node Exp-7/create.js` |
| Exp-8 | `node Exp-8/students.js insert`, then `node Exp-8/students.js` |
| Exp-9 | `node Exp-9/server.js` |
| Exp-10 | Open Exp-10 and run `npm install` followed by `npm start` |

Run one server at a time. Servers use port 3000. Exp-4 accepts GraphQL requests at /graphql. For example, send a POST with JSON `{"query":"{ students { id name } }"}`.

Exp-3 supports GET / and GET /messages. Send POST /messages with JSON such as `{"message":"Hello"}` to add a message.

Run `npm test` to check Exp-3 through Exp-6. Port 3000 must be free.

Exp-7 to Exp-10 need a running MongoDB instance. The default connection is `mongodb://127.0.0.1:27017`. Set `MONGO_URI` to use a different instance. Exp-8 inserts five records each time you pass `insert`.

The workshop sample database was created in the ignored `.mongo-data` folder using MongoDB on port 27018. To use it from this folder, start MongoDB in one terminal with `mongod --dbpath .mongo-data --port 27018`. In another PowerShell terminal set `$env:MONGO_URI="mongodb://127.0.0.1:27018"` before running the exercises. If `mongod` is not on PATH, use the full path to your MongoDB executable.

For the REST examples, use GET and POST on /students and PUT and DELETE on /students/:id. Exp-5 uses numeric IDs. Exp-9 and Exp-10 use MongoDB IDs. For POST and PUT in Exp-9 and Exp-10, send JSON like `{"name":"Aman","course":"CSE"}`.

Exp-10 contains a standalone project ready to publish to a GitHub repository. Create a repository and push the files from that folder when ready.
