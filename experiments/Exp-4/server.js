const express = require("express");
const { buildSchema } = require("graphql");
const { createHandler } = require("graphql-http/lib/use/express");

const app = express();
const schema = buildSchema(`
  type Student {
    id: ID!
    name: String!
  }

  type Query {
    students: [Student!]!
    student(id: ID!): Student
  }
`);

const students = [
  { id: "1", name: "Aman" },
  { id: "2", name: "Neha" }
];

const root = {
  students: () => students,
  student: ({ id }) => students.find((student) => student.id === id)
};

app.all("/graphql", createHandler({ schema, rootValue: root }));
app.listen(3000, () => console.log("GraphQL running on port 3000"));
