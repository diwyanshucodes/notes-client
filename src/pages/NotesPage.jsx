import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getNotes, createNote, deleteNote, updateNote } from '../api/notes';
const NotesPage = () => {

  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  //updateNote
  const [editingId, setEditingId] = useState(null)
  const [editTitle, setEditTitle] = useState('')
  const [editBody, setEditBody] = useState('')
  // add handleEdit function
  function startEdit(note) {
    setEditingId(note.id)
    setEditTitle(note.title)
    setEditBody(note.body)
  }

  function cancelEdit() {
    setEditingId(null)
    setEditTitle('')
    setEditBody('')
  }
  async function handleUpdate(id) {
    setError(null)
    try {
      const res = await updateNote(token, id, editTitle, editBody)
      const data = await res.json()
      if (!res.ok) {
        setError(data.error)
        return
      }
      setNotes(prev => prev.map(n => n.id === id ? data.note : n))
      cancelEdit()
    } catch (err) {
      setError('Failed to update note')
    }
  }
  //fetch all notes on mount
  const fetchNotes = async () => {
    setError(null)
    try {
      const res = await getNotes(token);
      const data = await res.json();
      if (!res.ok) {
        setError(data.error);
        return;
      }
      setNotes(data.notes);

    } catch (err) {
      setError('Failed to load notes');
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    fetchNotes();
  }, [])

  // create a note
  async function handleCreate(e) {
    e.preventDefault();
    setError(null)
    if (!title) return;
    try {
      const res = await createNote(token, title, body);

      const data = await res.json();
      if (!res.ok) {
        setError(data.error);
        return;
      }
      setNotes(prev => [...prev, data.note]);
      setTitle('');
      setBody('');

    } catch (err) {
      setError('Failed to create note');
    }
  }

  // delete a note
  async function handleDelete(id) {
    setError(null)
    try {

      const res = await deleteNote(token, id);
      if (!res.ok) {
        const data = await res.json()
        setError(data.error)
        return
      }
      setNotes(prev => prev.filter(n => n.id !== id));
    } catch (err) {
      setError('Failed to delete note')
    }
  }

  //logout
  function handleLogout() {
    localStorage.removeItem('token');
    navigate('/login');
  }

  if (loading) return <p>Loading...</p>
  return (

    <div className="notes-container">
      <div className="notes-header">
        <h1>My notes</h1>
        <button className="btn-secondary" onClick={handleLogout}>Logout</button>
      </div>
      {error && <p className="error">{error}</p>}


      <div className="create-form">
        <form onSubmit={handleCreate}>
          <input type="text" placeholder='title' value={title} onChange={e => setTitle(e.target.value)} />
          <textarea placeholder='Body (optional)' value={body} onChange={e => setBody(e.target.value)} />
          <button className="btn-primary" type='submit' >Add Note</button>
        </form>
      </div>
      {notes.length === 0 ? <p className="empty-state">No notes yet. Create one above</p> :
        notes.map(note => (
          <div className="note-card" key={note.id}>
            {editingId === note.id ? (
              <div>
                <input
                  value={editTitle}
                  onChange={e => setEditTitle(e.target.value)}

                />
                <textarea
                  value={editBody}
                  onChange={e => setEditBody(e.target.value)}
                />
                <div className="note-actions">
                  <button className="btn-primary" onClick={() => handleUpdate(note.id)}>Save</button>
                  <button className="btn-secondary" onClick={cancelEdit}>Cancel</button>
                </div>
              </div>
            ) :

              (<div>
                <h3>{note.title}</h3>
                <p>{note.body}</p>
                <div className="note-actions">
                  <button className="btn-secondary" onClick={() => startEdit(note)}>Edit</button>
                  <button className="btn-danger" onClick={() => handleDelete(note.id)}>Delete</button>
                </div>
                </div>)}
          </div>

        ))
      }
    </div>
  )
}

export default NotesPage