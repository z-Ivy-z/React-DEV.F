import { useState } from 'react';

export function EjemploHook() {

    // Declaración del estado
    const [mensaje, setMensaje] = useState("Hola mundo");

    return (
        <div>
            <p>{mensaje}</p>

            <button onClick={() => setMensaje("El mensaje cambió")}>
                Cambiar Mensaje
            </button>
        </div>
    );
}