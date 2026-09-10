// * Componente EjemploHook
// * Demuestra el uso básico de useState para manejar un mensaje de texto reactivo.

import { useState } from 'react';

export function EjemploHook() {

    // * Declaración del estado
    // * "mensaje" contiene el texto actual, "setMensaje" lo actualiza
    const [mensaje, setMensaje] = useState("Hola mundo");

    return (
        <div>
            {/* * Muestra el valor actual del estado */}
            <p>{mensaje}</p>

            {/* * Al hacer clic, actualiza el estado con un nuevo mensaje
                ? Esto provoca un re-render automático del componente */}
            <button onClick={() => setMensaje("El mensaje cambió")}>
                Cambiar Mensaje
            </button>
        </div>
    );
}
