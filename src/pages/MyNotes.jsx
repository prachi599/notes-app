import { Link } from "react-router-dom";
import { useState } from "react";

function MyNotes() {
  const [notes, setNotes] = useState(
    JSON.parse(localStorage.getItem("notes")) || [],
  );

  const categories = JSON.parse(localStorage.getItem("categories")) || [];

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const handleDelete = (id) => {
    const confirmDelete = window.confirm("Delete this note?");
    if (!confirmDelete) return;

    const updatedNotes = notes.filter((note) => note.id !== id);
    setNotes(updatedNotes);
    localStorage.setItem("notes", JSON.stringify(updatedNotes));
  };

  const filteredNotes = notes.filter((note) => {
    const matchesSearch = note.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "" || note.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <div className="flex justify-between mb-6">
        <h1 className="text-2xl font-bold">My Notes</h1>

        <Link
          to="/notes/new/edit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + New Note
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <input
          type="text"
          placeholder="Search notes..."
          className="w-full border p-3 rounded"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="w-full border p-3 rounded"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="">All Categories</option>

          {categories.map((cat) => (
            <option key={cat.id} value={cat.name}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {filteredNotes.length === 0 ? (
        <div className="bg-white border rounded h-60 flex flex-col items-center justify-center">
          <h2 className="text-xl font-bold">No notes found</h2>
          <p className="text-gray-500 mt-2">
            Try changing search or category filter
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredNotes.map((note) => (
            <div key={note.id} className="border p-4 rounded bg-white">
              <h2 className="font-bold text-lg">{note.title}</h2>

              <p className="text-sm text-gray-500 mb-2">
                Category: {note.category}
              </p>

              <div
                className="text-gray-700 mb-4"
                dangerouslySetInnerHTML={{ __html: note.content }}
              />
              <div className="flex gap-4">
                <Link to={`/notes/${note.id}`} className="text-blue-600">
                  View
                </Link>

                <Link to={`/notes/${note.id}/edit`} className="text-green-600">
                  Edit
                </Link>

                <button
                  onClick={() => handleDelete(note.id)}
                  className="text-red-500"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="border-t mt-8 pt-4 flex justify-between items-center text-sm text-gray-500">
        <p>
          Showing 1 - {categories.length} of {categories.length} results
        </p>

        <div className="flex items-center gap-3">
          <span>Rows:</span>

          <select className="border rounded px-2 py-1 text-gray-700">
            <option>10</option>
            <option>20</option>
            <option>50</option>
          </select>

          <span>Go to:</span>

          <input
            type="number"
            value="1"
            readOnly
            className="border rounded px-2 py-1 w-14 text-gray-700"
          />

          <button className="border px-3 py-1 rounded">‹</button>

          <button className="bg-red-500 text-white px-3 py-1 rounded">1</button>

          <button className="border px-3 py-1 rounded">›</button>
        </div>
      </div>
    </div>
  );
}

export default MyNotes;
