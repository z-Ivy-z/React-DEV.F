// * Componente Contador
// * Muestra un contador numérico con botones para incrementar, decrementar y reiniciar.
// * Los estilos se aplican dinámicamente desde App.css según el valor del contador.

import { useState } from 'react';

export function Contador() {
    // * Valor inicial del contador, se usa también para reiniciar
    let valorInicial = 0;

    // * Estado principal del contador
    // * "contador" tiene el valor actual, "setContador" lo actualiza y provoca re-render
    const [contador, setContador] = useState(valorInicial);

    // * Suma 1 al contador
    const incrementar = () => {
        setContador(contador + 1);
    };

    // * Resta 1 al contador
    // ! No permite valores negativos: muestra alerta si el contador ya es 0
    const decrementar = () => {
        if (contador > 0) {
            setContador(contador - 1);
        }
        else {
            alert("El contador no puede ser menor a 0");
        }
    };

    // * Vuelve el contador a su valor inicial (0)
    const reiniciar = () => {
        setContador(valorInicial);
    };

    return (
        <div>
            <h3>Contador</h3>

            {/* ? La clase cambia dinámicamente:
                - "rojo"  → cuando el contador es menor a 10
                - "verde" → cuando el contador es 10 o más
                Los estilos están definidos en App.css */}
            <p className={contador < 10 ? "rojo" : "verde"}>
                Valor del contador: {contador}
            </p>

            {/* * En JSX se usa "className" en lugar de "class" */}
            <button className='Mas' onClick={incrementar}>Incrementar</button>
            <button className='Menos' onClick={decrementar}>Decrementar</button>
            <button className='Zero' onClick={reiniciar}>Reiniciar</button>
        </div>
    );
}
