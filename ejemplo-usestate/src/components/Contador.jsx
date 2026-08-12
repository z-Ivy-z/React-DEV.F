import {useState} from 'react';

export function Contador() {
    let valorInicial = 0;
    const [contador, setContador] = useState(valorInicial);

    const incrementar = () => {
        setContador(contador + 1);
    };

    const decrementar = () => {
        if (contador > 0) {
            setContador(contador - 1);
        }
        else {
            alert("El contador no puede ser menor a 0");
        }
    };

    const reiniciar = () => {
        setContador(valorInicial);
    };

    return (
        <div>
            <h3>Contador</h3>
            <p className={contador < 10 ? "rojo" : "verde"}>Valor del contador: {contador} </p>            
            <button class = 'Mas' onClick={incrementar}>Incrementar</button>
            <button class = 'Menos' onClick={decrementar}>Decrementar</button>
            <button class = 'Zero' onClick={reiniciar}>Reiniciar</button>
        </div>
    );
}
