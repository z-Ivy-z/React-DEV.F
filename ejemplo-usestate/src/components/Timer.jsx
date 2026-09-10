    import { useEffect } from "react";
    import { formatTime } from "../tools/time";

    function Timer({
    task,
    isRunning,
    setIsRunning,
    incrementTaskTime,
    }) {
    useEffect(() => {
        // Si no hay una tarea o el contador está detenido,
        // no hacemos nada.
        if (!task || !isRunning) {
        return;
        }

        // Creamos un intervalo que se ejecuta
        // cada 1000 milisegundos = 1 segundo.
        const interval = setInterval(() => {
        incrementTaskTime();
        }, 1000);

        // Cleanup:
        // cuando el efecto termina, eliminamos el intervalo.
        return () => {
        clearInterval(interval);
        };
    }, [isRunning, task, incrementTaskTime]);

    if (!task) {
        return (
        <div className="timer empty-timer">
            <h2>No hay ninguna tarea seleccionada</h2>
            <p>Crea una tarea para comenzar.</p>
        </div>
        );
    }

    return (
        <div className="timer">
        <span className="timer-label">TAREA ACTUAL</span>

        <h2>{task.title}</h2>

        <div className="time-display">
            {formatTime(task.time)}
        </div>

        <div className="timer-status">
            {isRunning ? (
            <span className="running">
                ● Contador activo
            </span>
            ) : (
            <span className="paused">
                ● Contador pausado
            </span>
            )}
        </div>

        <div className="timer-buttons">
            {!isRunning ? (
            <button
                className="button primary"
                onClick={() => setIsRunning(true)}
            >
                ▶ Iniciar
            </button>
            ) : (
            <button
                className="button warning"
                onClick={() => setIsRunning(false)}
            >
                ⏸ Pausar
            </button>
            )}

            {task.completed === false && (
            <button
                className="button secondary"
                onClick={() => setIsRunning(false)}
            >
                ✓ Terminar sesión
            </button>
            )}
        </div>
        </div>
    );
    }

    export default Timer;
