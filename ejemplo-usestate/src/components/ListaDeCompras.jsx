import { useState } from "react";

export function ListaDeCompras (){
    const [producto, setProducto] = useState(''); 
    const [lista, setLista] = useState([]);

    const agregarProducto = () => {
        setLista([...lista, producto]);
        setProducto('');
    };

    const eliminarProducto = (productoEliminar) => {
        setLista(lista.filter((producto) => producto !== productoEliminar))
    };

    return (
    <div className="shopping-list">
        <h1>🛒 Lista de compras</h1>

        <div className="input-container">
        <input
            type="text"
            value={producto}
            onChange={(e) => setProducto(e.target.value)}
            onKeyDown={(e) => {
            if (e.key === "Enter") {
                agregarProducto();
            }
            }}
            placeholder="Escribe un producto"
        />

        <button onClick={agregarProducto}>
            Agregar
        </button>
        </div>

        <div className="products">
        {lista.map((producto) => (
            <div className="product" key={producto}>
            <span>{producto}</span>

            <button
                className="delete-button"
                onClick={() => eliminarProducto(producto)}
            >
                Eliminar
            </button>
            </div>
        ))}
        </div>
    </div>
    );


}
