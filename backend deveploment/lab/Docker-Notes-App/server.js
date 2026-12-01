const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

const DATA_DIR = "/app/data";
const DATA_FILE = path.join(DATA_DIR, "notes.json");

// Middleware
app.use(express.json());
app.use(express.static("public"));

// Create data directory and JSON file if they do not exist
if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
}

if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, "[]");
}

// Read notes
function readNotes() {
    try {
        const data = fs.readFileSync(DATA_FILE, "utf8");
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
}

// Save notes
function saveNotes(notes) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(notes, null, 2));
}

// READ - Get all notes
app.get("/api/notes", (req, res) => {
    const notes = readNotes();
    res.json(notes);
});

// CREATE - Add a new note
app.post("/api/notes", (req, res) => {
    const notes = readNotes();

    const newNote = {
        id: Date.now(),
        title: req.body.title,
        content: req.body.content
    };

    notes.push(newNote);
    saveNotes(notes);

    res.status(201).json(newNote);
});

// UPDATE - Edit a note
app.put("/api/notes/:id", (req, res) => {
    const notes = readNotes();
    const id = Number(req.params.id);

    const note = notes.find(note => note.id === id);

    if (!note) {
        return res.status(404).json({ message: "Note not found" });
    }

    note.title = req.body.title;
    note.content = req.body.content;

    saveNotes(notes);

    res.json(note);
});

// DELETE - Delete a note
app.delete("/api/notes/:id", (req, res) => {
    let notes = readNotes();
    const id = Number(req.params.id);

    notes = notes.filter(note => note.id !== id);

    saveNotes(notes);

    res.json({ message: "Note deleted successfully" });
});

// Start server on 0.0.0.0
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Notes App running on port ${PORT}`);
});