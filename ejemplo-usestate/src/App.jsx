/* import './App.css';
import { EjemploHook } from './components/EjemploHook';

function App() {
    return (
        <div>
            <h1>Ejemplo de useState</h1>

            <EjemploHook />
        </div>
    );
}

export default App; */

/* import './App.css';
import { CicloRender } from './components/CicloRender';

function App() {
    return (
        <div>
            <h1>Ejemplo de Reactividad</h1>

            <CicloRender />
        </div>
    );
}

export default App; */
import './App.css';
/* import { Contador } from './components/Contador';

function App() {
    return (
        <div>
            <h1>Ejemplo de Contador</h1>

            <Contador />
        </div>
    );
}

export default App;
 */

/* import { ListaDeCompras } from './components/ListaDeCompras';

function App () {
    return (
    <div>
        <ListaDeCompras/>
    </div>
    );
}

export default App; */
import { useMemo, useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import Timer from "./components/Timer";
import { formatTime } from "./tools/time";
import "./App.css";

const initialTasks = [
    {
        id: 1,
        title: "Aprender JSX",
        completed: true,
        time: 600,
    },
    {
        id: 2,
        title: "Aprender useEffect",
        completed: false,
        time: 0,
    },
    {
        id: 3,
        title: "Practicar useMemo",
        completed: false,
        time: 0,
    },
];

function App() {
    const [tasks, setTasks] = useState(initialTasks);
    const [activeTaskId, setActiveTaskId] = useState(2);
    const [isRunning, setIsRunning] = useState(false);

  // Encontramos la tarea que está seleccionada.
    const activeTask = tasks.find((task) => task.id === activeTaskId);

  // useMemo evita recalcular estos valores si "tasks"
  // no ha cambiado.
    const statistics = useMemo(() => {
    const completed = tasks.filter((task) => task.completed).length;

    const totalTime = tasks.reduce((total, task) => {
        return total + task.time;
    }, 0);

    return {
        total: tasks.length,
        completed,
        pending: tasks.length - completed,
        totalTime,
    };
    }, [tasks]);

  // Crear una tarea
    const addTask = (title) => {
    const newTask = {
        id: Date.now(),
        title,
        completed: false,
        time: 0,
    };

    setTasks((currentTasks) => [...currentTasks, newTask]);
    };

  // Seleccionar una tarea
    const selectTask = (id) => {
    // Si estaba corriendo, detenemos el contador
    setIsRunning(false);

    setActiveTaskId(id);
    };

  // Completar una tarea
    const toggleTaskCompleted = (id) => {
        setTasks((currentTasks) =>
        currentTasks.map((task) =>
            task.id === id
            ? {
                ...task,
                completed: !task.completed,
                }
            : task
        )
        );
    };

  // Eliminar una tarea
    const deleteTask = (id) => {
        setTasks((currentTasks) =>
        currentTasks.filter((task) => task.id !== id)
        );

    // Si eliminamos la tarea activa,
    // seleccionamos otra disponible.
        if (id === activeTaskId) {
        setIsRunning(false);

        const remainingTasks = tasks.filter(
            (task) => task.id !== id
        );

        if (remainingTasks.length > 0) {
            setActiveTaskId(remainingTasks[0].id);
        } else {
            setActiveTaskId(null);
        }
        }
    };

  // Añadir un segundo a la tarea activa
    const incrementTaskTime = () => {
        if (!activeTaskId) return;

        setTasks((currentTasks) =>
        currentTasks.map((task) =>
            task.id === activeTaskId
            ? {
                ...task,
                time: task.time + 1,
                }
            : task
        )
        );
    };

    return (
        <div className="app">
        <header className="header">
            <div>
            <h1>⏱️ Task Timer</h1>
            <p>Gestiona tus tareas y controla tu tiempo.</p>
            </div>
        </header>

        <main className="container">
            <section className="statistics">
            <div className="stat-card">
                <span>Total</span>
                <strong>{statistics.total}</strong>
            </div>

            <div className="stat-card">
                <span>Completadas</span>
                <strong>{statistics.completed}</strong>
            </div>

            <div className="stat-card">
                <span>Pendientes</span>
                <strong>{statistics.pending}</strong>
            </div>

            <div className="stat-card">
                <span>Tiempo total</span>
                <strong>
                {formatTime(statistics.totalTime)}
                </strong>
            </div>
            </section>

            <section className="timer-section">
            <Timer
                task={activeTask}
                isRunning={isRunning}
                setIsRunning={setIsRunning}
                incrementTaskTime={incrementTaskTime}
            />
            </section>

            <section className="tasks-section">
            <div className="section-header">
                <div>
                <h2>Mis tareas</h2>
                <p>Selecciona una tarea para comenzar a trabajar.</p>
                </div>
            </div>

            <TaskForm onAddTask={addTask} />

            <TaskList
                tasks={tasks}
                activeTaskId={activeTaskId}
                onSelectTask={selectTask}
                onToggleComplete={toggleTaskCompleted}
                onDeleteTask={deleteTask}
            />
            </section>
        </main>
        </div>
    );
    }

    export default App;
