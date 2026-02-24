import { useState } from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  const [inputValue, setInputValue] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editingText, setEditingText] = useState('')
  const [suggestion, setSuggestion] = useState(null)
  const [suggestionLoading, setSuggestionLoading] = useState(false)
  const [suggestionError, setSuggestionError] = useState(null)

  async function fetchSuggestion() {
    setSuggestionLoading(true)
    setSuggestionError(null)
    setSuggestion(null)
    try {
      const res = await fetch('/api/suggest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ todos }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed to get suggestion')
      setSuggestion(data.suggestion || '')
    } catch (err) {
      setSuggestionError(err.message || 'Something went wrong')
    } finally {
      setSuggestionLoading(false)
    }
  }

  function handleAddSuggestion() {
    if (!suggestion?.trim()) return
    setTodos((prev) => [...prev, { id: crypto.randomUUID(), text: suggestion.trim() }])
    setSuggestion(null)
  }

  function handleAdd(e) {
    e.preventDefault()
    const text = inputValue.trim()
    if (!text) return
    setTodos((prev) => [...prev, { id: crypto.randomUUID(), text }])
    setInputValue('')
  }

  function handleRemove(id) {
    setTodos((prev) => prev.filter((t) => t.id !== id))
    if (editingId === id) {
      setEditingId(null)
      setEditingText('')
    }
  }

  function handleStartEdit(todo) {
    setEditingId(todo.id)
    setEditingText(todo.text)
  }

  function handleSaveEdit(e) {
    e.preventDefault()
    const text = editingText.trim()
    if (!text) return
    setTodos((prev) =>
      prev.map((t) => (t.id === editingId ? { ...t, text } : t))
    )
    setEditingId(null)
    setEditingText('')
  }

  function handleCancelEdit() {
    setEditingId(null)
    setEditingText('')
  }

  return (
    <div className="app">
      <h1>Todo</h1>
      <form onSubmit={handleAdd} className="add-todo-form">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="What needs to be done?"
          aria-label="New todo"
        />
        <button type="submit">Add</button>
      </form>
      <div className="suggest-section">
        <button
          type="button"
          className="suggest-btn"
          onClick={fetchSuggestion}
          disabled={suggestionLoading}
          aria-label="Suggest next todo"
        >
          {suggestionLoading ? 'Suggesting…' : 'Suggest next todo'}
        </button>
        {suggestionError && (
          <p className="suggestion-error" role="alert">
            {suggestionError}
          </p>
        )}
        {suggestion && (
          <div className="suggestion-card">
            <p className="suggestion-text">{suggestion}</p>
            <div className="suggestion-actions">
              <button type="button" onClick={handleAddSuggestion}>
                Add
              </button>
              <button type="button" onClick={() => setSuggestion(null)}>
                Dismiss
              </button>
            </div>
          </div>
        )}
      </div>
      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo.id}>
            {editingId === todo.id ? (
              <form onSubmit={handleSaveEdit} className="todo-edit-form">
                <input
                  type="text"
                  value={editingText}
                  onChange={(e) => setEditingText(e.target.value)}
                  aria-label="Edit todo"
                  autoFocus
                />
                <button type="submit">Save</button>
                <button type="button" onClick={handleCancelEdit}>
                  Cancel
                </button>
              </form>
            ) : (
              <>
                <span className="todo-text">{todo.text}</span>
                <div className="todo-actions">
                  <button
                    type="button"
                    onClick={() => handleStartEdit(todo)}
                    aria-label={`Edit ${todo.text}`}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRemove(todo.id)}
                    aria-label={`Remove ${todo.text}`}
                  >
                    Remove
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
