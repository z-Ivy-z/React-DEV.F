import { formatTime } from "../tools/time";

    function TaskItem({
    task,
    isActive,
    onSelect,
    onToggleComplete,
    onDelete,
    }) {
    return (
        <article
        className={`task-item ${
            isActive ? "active" : ""
        } ${task.completed ? "completed" : ""}`}
        >
        <button
            className="task-content"
            onClick={() => onSelect(task.id)}
        >
            <span
            className={`task-checkbox ${
                task.completed ? "checked" : ""
            }`}
            onClick={(event) => {
                event.stopPropagation();
                onToggleComplete(task.id);
            }}
            >
            {task.completed ? "✓" : ""}
            </span>

            <span className="task-info">
            <strong>{task.title}</strong>

            <small>
                {task.completed
                ? "Tarea completada"
                : isActive
                ? "Tarea seleccionada"
                : "Tarea pendiente"}
            </small>
            </span>
        </button>

        <div className="task-actions">
            <span className="task-time">
            {formatTime(task.time)}
            </span>

            <button
            className="delete-button"
            onClick={() => onDelete(task.id)}
            aria-label={`Eliminar ${task.title}`}
            >
            🗑️
            </button>
        </div>
        </article>
    );
    }

export default TaskItem;
