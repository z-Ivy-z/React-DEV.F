import { useState } from "react";

    function TaskForm({ onAddTask }) {
    const [title, setTitle] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();

        const cleanTitle = title.trim();

        if (!cleanTitle) {
        return;
        }

        onAddTask(cleanTitle);

        setTitle("");
    };

    return (
        <form
        className="task-form"
        onSubmit={handleSubmit}
        >
        <input
            type="text"
            placeholder="Ej. Estudiar React durante 30 minutos..."
            value={title}
            onChange={(event) =>
            setTitle(event.target.value)
            }
        />

        <button
            type="submit"
            className="button primary"
        >
            + Agregar
        </button>
        </form>
    );
    }

export default TaskForm;

