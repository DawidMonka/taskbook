function TaskForm({
    title,
    category,
    priority,
    onTitleChange,
    onCategoryChange,
    onPriorityChange,
    onSubmit,
}) {
    return (
        <form className="task-form" onSubmit={onSubmit}>
            <div className="field field-title">
                <label htmlFor="task-title">Nowe zadanie</label>
                <input
                    id="task-title"
                    value={title}
                    onChange={(event) => onTitleChange(event.target.value)}
                    placeholder="Np. dodać widok szczegółów taska"
                />
            </div>

            <div className="field">
                <label htmlFor="task-category">Kategoria</label>
                <input
                    id="task-category"
                    value={category}
                    onChange={(event) => onCategoryChange(event.target.value)}
                    placeholder="Frontend"
                />
            </div>

            <div className="field">
                <label htmlFor="task-priority">Priorytet</label>
                <select
                    id="task-priority"
                    value={priority}
                    onChange={(event) => onPriorityChange(event.target.value)}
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
    )
}

export default TaskForm



