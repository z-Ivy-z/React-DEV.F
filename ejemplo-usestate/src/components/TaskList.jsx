import TaskItem from "./TaskItem";

    function TaskList({
    tasks,
    activeTaskId,
    onSelectTask,
    onToggleComplete,
    onDeleteTask,
    }) {
    if (tasks.length === 0) {
        return (
        <div className="empty-tasks">
            <div className="empty-icon">📋</div>

            <h3>No tienes tareas</h3>

            <p>
            Crea tu primera tarea utilizando el formulario
            de arriba.
            </p>
        </div>
        );
    }

    return (
        <div className="task-list">
        {tasks.map((task) => (
            <TaskItem
            key={task.id}
            task={task}
            isActive={task.id === activeTaskId}
            onSelect={onSelectTask}
            onToggleComplete={onToggleComplete}
            onDelete={onDeleteTask}
            />
        ))}
        </div>
    );
    }

export default TaskList;
