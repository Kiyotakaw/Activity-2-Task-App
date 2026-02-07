import { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  // ✅ Initialize from localStorage (IMPORTANT FIX)
  const [notes, setNotes] = useState(() => {
    return JSON.parse(localStorage.getItem("notes")) || [];
  });

  const [text, setText] = useState("");
  const [editingId, setEditingId] = useState(null);

  // ✅ Sync to localStorage on change
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const handleAddOrUpdate = () => {
    if (!text.trim()) return;

    if (editingId) {
      setNotes(
        notes.map(n =>
          n.id === editingId ? { ...n, text } : n
        )
      );
      setEditingId(null);
    } else {
      setNotes([...notes, { id: Date.now(), text }]);
    }

    setText("");
  };

  const handleEdit = note => {
    setText(note.text);
    setEditingId(note.id);
  };

  const handleDelete = id => {
    setNotes(notes.filter(n => n.id !== id));
  };

  return (
    <div className="bg-gray-50 flex justify-center items-start min-h-[100svh] py-10">
      <div className="w-[560px] bg-red-100 rounded-2xl shadow-xl border border-gray-200 p-8">

        <h1 className="text-2xl font-semibold text-purple-500">
          Notes CRUD (localStorage)
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Wireframe-friendly layout to demo CRUD + localStorage.
        </p>

        {/* CREATE NOTE */}
        <div className="mt-8 border border-dashed border-blue-200 rounded-2xl p-6">
          <p className="text-xs font-semibold tracking-widest text-purple-500 mb-4">
            CREATE NOTE
          </p>

          <div className="flex gap-4">
            <input
              type="text"
              placeholder="Enter a note"
              value={text}
              onChange={e => setText(e.target.value)}
              className="flex-1 h-12 rounded-xl border border-gray-200 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <button
              onClick={handleAddOrUpdate}
              className="h-12 px-6 rounded-xl bg-purple-500 text-white text-sm font-medium hover:bg-gray-800"
            >
              {editingId ? "Update Note" : "Add Note"}
            </button>
          </div>
        </div>

        {/* NOTES */}
        <div className="mt-8 border border-dashed border-blue-200 rounded-2xl p-6">
          <p className="text-xs font-semibold tracking-widest text-purple-500 mb-4">
            NOTES
          </p>

          {notes.length === 0 ? (
            <div className="h-20 flex items-center justify-center rounded-xl bg-gray-50 text-sm text-gray-500">
              No notes yet.
            </div>
          ) : (
            <ul className="space-y-3">
              {notes.map(note => (
                <li
                  key={note.id}
                  className="flex items-center justify-between rounded-xl border border-gray-200 px-4 py-3"
                >
                  <span className="text-sm text-gray-900">
                    {note.text}
                  </span>

                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(note)}
                      className="text-xs px-3 py-1.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-100"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(note.id)}
                      className="text-xs px-3 py-1.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-red-50 hover:text-red-600"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

      </div>
    </div>
  );
}
