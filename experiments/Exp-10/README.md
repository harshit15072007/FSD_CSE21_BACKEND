# Student API

A small Express and MongoDB API for managing student records.

## Run locally

Install Node.js and start MongoDB locally. From this folder run:

```sh
npm install
npm start
```

The API uses `studentDB.students` on the local MongoDB server. To use another MongoDB instance, set the `MONGO_URI` environment variable before starting. The default port is 3000.

## Routes

| Method | Path | Action |
| --- | --- | --- |
| POST | /students | Add a student |
| GET | /students | List students |
| PUT | /students/:id | Update a student |
| DELETE | /students/:id | Delete a student |

For POST and PUT, send JSON such as:

```json
{ "name": "Aman", "course": "CSE" }
```

Use the `_id` returned by GET for the update and delete routes.
