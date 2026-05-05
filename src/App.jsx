import { useEffect, useState } from 'react'
import './App.css'

const STORAGE_KEY = 'task-book.tasks'

const initialTasks = [
  {
    id: 'task-1',
    title: 'Rozpisać MVP aplikacji',
    category: 'Planowanie',
    priority: 'high',
    done: true,
  },
  {
    id: 'task-2',
    title: 'Zbudować ekran listy zadań',
    category: 'Frontend',
    priority: 'medium',
    done: false,
  },
  {
    id: 'task-3',
    title: 'Dodać zapis do localStorage',
    category: 'Frontend',
    priority: 'low',
    done: false,
  },
]

function createTask(title, category, priority) {
  return {
    id: crypto.randomUUID(),
    title: title.trim(),
    category: category.trim() || 'Ogólne',
    priority,
    done: false,
  }
}

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem(STORAGE_KEY)

    if (!savedTasks) {
      return initialTasks
    }

    try {
      return JSON.parse(savedTasks)
    } catch {
      return initialTasks
    }
  })
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('')
  const [priority, setPriority] = useState('medium')
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  const totalCount = tasks.length
  const completedCount = tasks.filter((task) => task.done).length
  const openCount = totalCount - completedCount
  const highPriorityCount = tasks.filter(
    (task) => task.priority === 'high' && !task.done,
  ).length

  const filteredTasks = tasks.filter((task) => {
    const matchesFilter =
      filter === 'all' ||
      (filter === 'open' && !task.done) ||
      (filter === 'done' && task.done)

    const normalizedQuery = query.trim().toLowerCase()
    const matchesQuery =
      normalizedQuery.length === 0 ||
      task.title.toLowerCase().includes(normalizedQuery) ||
      task.category.toLowerCase().includes(normalizedQuery)

    return matchesFilter && matchesQuery
  })

  function handleSubmit(event) {
    event.preventDefault()

    if (!title.trim()) {
      return
    }

    setTasks((currentTasks) => [
      createTask(title, category, priority),
      ...currentTasks,
    ])
    setTitle('')
    setCategory('')
    setPriority('medium')
  }

  function handleToggle(taskId) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, done: !task.done } : task,
      ),
    )
  }

  function handleDelete(taskId) {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== taskId))
  }

  function handleClearCompleted() {
    setTasks((currentTasks) => currentTasks.filter((task) => !task.done))
  }

  return (
    <main className="app-shell">
      <section className="hero-panel">
        <div>
          <p className="eyebrow">Task Book</p>
          <h1>Prosty system do ogarniania zadań bez nadmiaru.</h1>
          <p className="hero-copy">
            Zaczynamy od solidnego MVP: dodawanie tasków, statusy, filtrowanie i
            trwały zapis w przeglądarce.
          </p>
        </div>

        <div className="stats-grid" aria-label="Podsumowanie zadań">
          <article className="stat-card">
            <span className="stat-label">Wszystkie</span>
            <strong>{totalCount}</strong>
          </article>
          <article className="stat-card">
            <span className="stat-label">Otwarte</span>
            <strong>{openCount}</strong>
          </article>
          <article className="stat-card">
            <span className="stat-label">Zrobione</span>
            <strong>{completedCount}</strong>
          </article>
          <article className="stat-card stat-card-accent">
            <span className="stat-label">Wysoki priorytet</span>
            <strong>{highPriorityCount}</strong>
          </article>
        </div>
      </section>

      <section className="workspace-panel">
        <form className="task-form" onSubmit={handleSubmit}>
          <div className="field field-title">
            <label htmlFor="task-title">Nowe zadanie</label>
            <input
              id="task-title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Np. dodać widok szczegółów taska"
            />
          </div>

          <div className="field">
            <label htmlFor="task-category">Kategoria</label>
            <input
              id="task-category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              placeholder="Frontend"
            />
          </div>

          <div className="field">
            <label htmlFor="task-priority">Priorytet</label>
            <select
              id="task-priority"
              value={priority}
              onChange={(event) => setPriority(event.target.value)}
            >
              <option value="low">Niski</option>
              <option value="medium">Średni</option>
              <option value="high">Wysoki</option>
            </select>
          </div>

          <button className="primary-button" type="submit">
            Dodaj task
          </button>
        </form>

        <div className="toolbar">
          <div className="filter-group" role="tablist" aria-label="Filtr statusu">
            <button
              className={filter === 'all' ? 'filter-chip active' : 'filter-chip'}
              type="button"
              onClick={() => setFilter('all')}
            >
              Wszystkie
            </button>
            <button
              className={filter === 'open' ? 'filter-chip active' : 'filter-chip'}
              type="button"
              onClick={() => setFilter('open')}
            >
              Otwarte
            </button>
            <button
              className={filter === 'done' ? 'filter-chip active' : 'filter-chip'}
              type="button"
              onClick={() => setFilter('done')}
            >
              Zrobione
            </button>
          </div>

          <div className="search-box">
            <label className="sr-only" htmlFor="task-search">
              Szukaj zadań
            </label>
            <input
              id="task-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Szukaj po nazwie lub kategorii"
            />
          </div>
        </div>

        <div className="list-header">
          <div>
            <h2>Lista zadań</h2>
            <p>
              {filteredTasks.length} z {totalCount} pozycji pasuje do bieżącego widoku.
            </p>
          </div>

          <button
            className="ghost-button"
            type="button"
            onClick={handleClearCompleted}
            disabled={completedCount === 0}
          >
            Wyczyść zakończone
          </button>
        </div>

        {filteredTasks.length === 0 ? (
          <div className="empty-state">
            <h3>Brak wyników</h3>
            <p>Zmień filtr albo dodaj pierwsze zadanie do bieżącej listy.</p>
          </div>
        ) : (
          <ul className="task-list">
            {filteredTasks.map((task) => (
              <li key={task.id} className={task.done ? 'task-card done' : 'task-card'}>
                <button
                  className={task.done ? 'toggle-button checked' : 'toggle-button'}
                  type="button"
                  onClick={() => handleToggle(task.id)}
                  aria-label={task.done ? 'Oznacz jako niezrobione' : 'Oznacz jako zrobione'}
                >
                  <span />
                </button>

                <div className="task-content">
                  <div className="task-topline">
                    <h3>{task.title}</h3>
                    <span className={`priority-badge ${task.priority}`}>
                      {task.priority === 'high'
                        ? 'Wysoki'
                        : task.priority === 'medium'
                          ? 'Średni'
                          : 'Niski'}
                    </span>
                  </div>
                  <p>{task.category}</p>
                </div>

                <button
                  className="delete-button"
                  type="button"
                  onClick={() => handleDelete(task.id)}
                >
                  Usuń
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}

export default App
