
import { useState } from "react";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");

  const notes = [
    {
      id: 1,
      title: "Data Structures",
      subject: "DSA",
      description: "Arrays, linked lists, stacks and queues."
    },
    {
      id: 2,
      title: "Operating System",
      subject: "OS",
      description: "Processes, scheduling and memory management."
    },
    {
      id: 3,
      title: "Object Oriented Programming",
      subject: "OOP",
      description: "Classes, objects, inheritance and polymorphism."
    },
    {
      id: 4,
      title: "Web Development",
      subject: "FSD",
      description: "HTML, CSS, JavaScript and React."
    }
  ];

  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(search.toLowerCase()) ||
      note.subject.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">

      <nav className="navbar">
        <h2>Notes Portal</h2>

        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#">Subjects</a>
          <a href="#">About</a>
        </div>
      </nav>

      <section className="hero">
        <h1>Notes Portal</h1>
        <p>Find your study notes easily</p>

        <input
          type="text"
          placeholder="Search notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </section>

      <section className="content">
        <h2>Available Notes</h2>

        <div className="notes">
          {filteredNotes.length > 0 ? (
            filteredNotes.map((note) => (
              <div className="note-card" key={note.id}>
                <span>{note.subject}</span>

                <h3>{note.title}</h3>

                <p>{note.description}</p>

                <button>View Notes</button>
              </div>
            ))
          ) : (
            <p className="no-results">No notes found.</p>
          )}
        </div>
      </section>

    </div>
  );
}

export default App;
