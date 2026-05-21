import { Link, useParams } from "react-router-dom";

function NoteDetails() {
  const { id } = useParams();

  const notes = JSON.parse(localStorage.getItem("notes")) || [];

  const note = notes.find((item) => item.id === Number(id));

  if (!note) {
    return <h1 className="text-2xl font-bold">Note not found</h1>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Note Details</h1>

        <Link
          to={`/notes/${note.id}/edit`}
          className="text-blue-600 font-semibold"
        >
          Edit
        </Link>
      </div>

      <div className="mb-6">
        <label className="font-semibold text-gray-700">Title</label>
        <div className="w-full border rounded px-4 py-3 mt-2 bg-white">
          {note.title}
        </div>
      </div>

      <div className="mb-6">
        <label className="font-semibold text-gray-700">Category</label>
        <div className="mt-3">
          <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full font-semibold">
            {note.category}
          </span>
        </div>
      </div>

      <div>
        <label className="font-semibold text-gray-700">Content</label>
        <div className="w-full border rounded px-4 py-6 mt-2 bg-white min-h-64">
          <div dangerouslySetInnerHTML={{ __html: note.content }} />
        </div>
      </div>
    </div>
  );
}

export default NoteDetails;