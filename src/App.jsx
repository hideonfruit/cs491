import { useState } from 'react'

// Minimal, black & white input + plus button with tasks listed below
const App = () => {
  const [text, setText] = useState('')
  const [tasks, setTasks] = useState([]) // kept to preserve add behavior (append at end)

  const addTask = () => {
    const trimmed = text.trim()
    if (!trimmed) return
    setTasks(prev => [...prev, { id: String(prev.length + 1), text: trimmed }])
    setText('')
  }

  const onKeyDown = (e) => {
    if (e.key === 'Enter') addTask()
  }

  return (
    <div className="minimal-container">
      <div className="stack">
        <div className="minimal-wrap">
          <input
            type="text"
            placeholder="Add a task"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={onKeyDown}
            className="minimal-input"
            aria-label="Task input"
          />
          <button className="minimal-button" onClick={addTask} aria-label="Add task">+</button>
        </div>

        <ul className="task-list" aria-live="polite">
          {tasks.map(t => (
            <li key={t.id} className="task-item">{t.text}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default App
