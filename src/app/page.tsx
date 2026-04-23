"use client";

import { useState, useEffect } from "react";
import NoteItem from "@/components/NoteItem";

export default function Home() {
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState<string[]>([]);

  // Load saved notes
  useEffect(() => {
    const saved = localStorage.getItem("notes");
    if (saved) setNotes(JSON.parse(saved));
  }, []);

  // Save notes
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = () => {
    if (!note) return;
    setNotes([...notes, note]);
    setNote("");
  };

  const deleteNote = (index: number) => {
    setNotes(notes.filter((_, i) => i !== index));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>📝 Notes App</h1>

      <input
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Write note..."
        style={{ padding: "10px", marginRight: "10px" }}
      />

      <button onClick={addNote}>Add</button>

      <div style={{ marginTop: "20px" }}>
        {notes.map((n, i) => (
          <NoteItem key={i} text={n} onDelete={() => deleteNote(i)} />
        ))}
      </div>
    </div>
  );
}