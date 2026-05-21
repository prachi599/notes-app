import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";

function EditNote() {
  const navigate = useNavigate();
  const { id } = useParams();

  const notes = JSON.parse(localStorage.getItem("notes")) || [];
  const categories = JSON.parse(localStorage.getItem("categories")) || [];

  const existingNote = notes.find((n) => n.id === Number(id));

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [content, setContent] = useState("");

  // 👉 Load existing data when editing
  useEffect(() => {
    if (existingNote) {
      setTitle(existingNote.title);
      setCategory(existingNote.category);
      setContent(existingNote.content);
    }
  }, []);

  const handleSave = () => {
    let updatedNotes;

    if (existingNote) {
      // ✏️ update note
      updatedNotes = notes.map((n) =>
        n.id === Number(id) ? { ...n, title, category, content } : n,
      );
    } else {
      // ➕ create new note
      const newNote = {
        id: Date.now(),
        title,
        category,
        content,
      };

      updatedNotes = [...notes, newNote];
    }

    localStorage.setItem("notes", JSON.stringify(updatedNotes));

    navigate("/notes");
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">
        {existingNote ? "Edit Note" : "Create Note"}
      </h1>

      <input
        type="text"
        placeholder="Title"
        className="w-full border p-3 mb-4"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <select
        className="w-full border p-3 mb-4"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="">Select Category</option>

        {categories.map((cat) => (
          <option key={cat.id} value={cat.name}>
            {cat.name}
          </option>
        ))}
      </select>

      <ReactQuill
        value={content}
        onChange={setContent}
        className="mt-2 bg-white"
      />

      <button
        onClick={handleSave}
        className="bg-blue-600 text-white px-5 py-2 rounded"
      >
        Save Note
      </button>
    </div>
  );
}

export default EditNote;
