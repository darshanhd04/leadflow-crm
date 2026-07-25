import { useEffect, useState } from "react";
import { FaTrash } from "react-icons/fa";
import { toast } from "react-toastify";

import {
  getLeadNotes,
  addLeadNote,
  deleteLeadNote,
} from "../../services/leadService";

function NotesSection({ leadId }) {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (leadId) {
      fetchNotes();
    }
  }, [leadId]);

  const fetchNotes = async () => {
    try {
      setLoading(true);

      const response = await getLeadNotes(leadId);

      setNotes(response.notes || []);
    } catch (error) {
      console.error("Fetch Notes Error:", error);

      toast.error(
        error.response?.data?.message ||
          "Failed to load notes."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleAddNote = async (e) => {
    e.preventDefault();

    if (!text.trim()) {
      toast.warning("Please enter a note.");
      return;
    }

    try {
      setSubmitting(true);

      await addLeadNote(leadId, {
        text: text.trim(),
      });

      toast.success("Note added successfully!");

      setText("");

      await fetchNotes();
    } catch (error) {
      console.error("Add Note Error:", error);

      toast.error(
        error.response?.data?.message ||
          "Failed to add note."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (noteId) => {
    if (!window.confirm("Delete this note?")) return;

    try {
      await deleteLeadNote(noteId);

      setNotes((prev) =>
        prev.filter((note) => note._id !== noteId)
      );

      toast.success("Note deleted successfully!");
    } catch (error) {
      console.error("Delete Note Error:", error);

      toast.error(
        error.response?.data?.message ||
          "Failed to delete note."
      );
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mt-8">
      <h2 className="text-2xl font-bold mb-6">
        Notes
      </h2>

      {/* Add Note Form */}
      <form
        onSubmit={handleAddNote}
        className="flex gap-3 mb-6"
      >
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write a note..."
          className="flex-1 border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          type="submit"
          disabled={submitting}
          className={`px-6 py-3 rounded-lg text-white transition ${
            submitting
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {submitting ? "Adding..." : "Add"}
        </button>
      </form>

      {/* Notes List */}
      {loading ? (
        <div className="text-center py-6">
          <p className="text-gray-500">
            Loading notes...
          </p>
        </div>
      ) : notes.length === 0 ? (
        <div className="text-center py-6">
          <p className="text-gray-500">
            No notes available.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {notes.map((note) => (
            <div
              key={note._id}
              className="border rounded-lg p-4 flex justify-between items-start hover:shadow-md transition"
            >
              <div className="flex-1">
                <p className="text-gray-800 whitespace-pre-wrap">
                  {note.text}
                </p>

                <p className="text-sm text-gray-500 mt-2">
                  <span className="font-medium">
                    {note.user?.fullName || "System"}
                  </span>{" "}
                  •{" "}
                  {new Date(
                    note.createdAt
                  ).toLocaleString()}
                </p>
              </div>

              <button
                onClick={() => handleDelete(note._id)}
                className="text-red-600 hover:text-red-800 ml-4"
                title="Delete Note"
              >
                <FaTrash size={18} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default NotesSection;