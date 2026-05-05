const { v4: uuidv4 } = require("uuid");
const Note = require("../models/note.model");

let notes = [];

const createNote = (data) => {
    const note = new Note({
        id: uuidv4(),
        title: data.title,
        content: data.content,
        createdAt: new Date()
    });

    notes.push(note);
    return note;
};

const getAllNotes = () => notes;

const deleteNote = (id) => {
    const index = notes.findIndex(n => n.id === id);

    if (index === -1) return null;

    return notes.splice(index, 1)[0];
};

module.exports = {
    createNote,
    getAllNotes,
    deleteNote
};