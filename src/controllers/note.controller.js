const noteService = require("../services/note.service");

exports.createNote = (req, res) => {
    const { title, content } = req.body;

    if (!title || !content) {
        return res.status(400).json({ message: "Title & content required" });
    }

    const note = noteService.createNote({ title, content });
    res.status(201).json(note);
};

exports.getNotes = (req, res) => {
    const notes = noteService.getAllNotes();
    res.json(notes);
};

exports.deleteNote = (req, res) => {
    const note = noteService.deleteNote(req.params.id);

    if (!note) {
        return res.status(404).json({ message: "Note not found" });
    }
    return { data: note, message: "Deleted" };
    // res.json({ message: "Deleted", note });
};