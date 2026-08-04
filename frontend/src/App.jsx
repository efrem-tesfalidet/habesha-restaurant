// frontend/src/App.jsx
import { useEffect, useState } from 'react';
import {
  getNotes,
  createNote,
  updateNote,
  deleteNote
} from './api/notesApi';

function App() {
  const [notes, setNotes] = useState([]);
  const [form, setForm] = useState({ title: '', content: '' });
  const [editingId, setEditingId] = useState(null);

  const fetchNotes = async () => {
    try {
      const res = await getNotes();
      setNotes(res.data);
    } catch (err) {
      console.error('Error fetching notes', err);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await updateNote(editingId, form);
      } else {
        await createNote(form);
      }
      setForm({ title: '', content: '' });
      setEditingId(null);
      fetchNotes();
    } catch (err) {
      console.error('Error saving note', err);
    }
  };

  const handleEdit = (note) => {
    setForm({ title: note.title, content: note.content });
    setEditingId(note._id);
  };

  const handleDelete = async (id) => {
    try {
      await deleteNote(id);
      fetchNotes();
    } catch (err) {
      console.error('Error deleting note', err);
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm({ title: '', content: '' });
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '1rem' }}>
      <h1>MERN Notes App</h1>

      <form onSubmit={handleSubmit} style={{ marginBottom: '1.5rem' }}>
        <div>
          <label>Title</label>
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            style={{ width: '100%', padding: '0.5rem', marginBottom: '0.5rem' }}
            required
          />
        </div>
        <div>
          <label>Content</label>
          <textarea
            name="content"
            value={form.content}
            onChange={handleChange}
            style={{ width: '100%', padding: '0.5rem', minHeight: '100px' }}
            required
          />
        </div>
        <button type="submit" style={{ marginTop: '0.5rem' }}>
          {editingId ? 'Update Note' : 'Add Note'}
        </button>
        {editingId && (
          <button
            type="button"
            onClick={handleCancelEdit}
            style={{ marginLeft: '0.5rem' }}
          >
            Cancel
          </button>
        )}
      </form>

      <h2>All Notes</h2>
      {notes.length === 0 && <p>No notes yet.</p>}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {notes.map((note) => (
          <li
            key={note._id}
            style={{
              border: '1px solid #ccc',
              padding: '0.75rem',
              marginBottom: '0.5rem'
            }}
          >
            <strong>{note.title}</strong>
            <p>{note.content}</p>
            <small>
              Created: {new Date(note.createdAt).toLocaleString()}
            </small>
            <div style={{ marginTop: '0.5rem' }}>
              <button onClick={() => handleEdit(note)}>Edit</button>
              <button
                onClick={() => handleDelete(note._id)}
                style={{ marginLeft: '0.5rem' }}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
