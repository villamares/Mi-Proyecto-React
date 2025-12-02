
import React, { useState } from 'react'

const MiPrimerEstado = () => {
    // Problemática....
    // let nombre = "Adrian Villamares";
    // let cambiarNombre = e => {
    //     nombre = "Ana Laura Esquivel";

    const [nombre, setNombre] = useState("Adrian Villamares");
    const [hover, setHover] = useState(false)
    console.log(nombre);
    

    const cambiarNombre = e => {
        // setNombre("Ana Laura Esquivel");
        setNombre(n => n === "Adrian Villamares" ? "Ana Laura Esquivel" : "Adrian Villamares");

    }

    const modificarNombre = (e, nombreFijo) => {
        setNombre(nombreFijo);
    }
    return (
        <div>
            <h2>Mi Primer Estado</h2>
            <strong>{nombre}</strong>
            <div>
                <button
                    onClick={cambiarNombre}>
                    Cambiar Nombre
                </button>
            </div>
            <div>
                <input
                    type="text"
                    placeholder='Ingresa Nombre'
                    onChange={e => modificarNombre(e, e.target.value)}
                />
            </div>
            <div
                id='caja'
                style={{
                    backgroundColor: hover ? 'lightblue' : 'red',
                    borderRadius: hover ? '50px' : '10px',
                    transform: hover ? 'scale(1.1)' : 'scale(1)',
                    transition: 'all 0.3s ease'
                }}
                onMouseEnter={e => setHover(true)}
                onMouseLeave={e => setHover(false)}
            >
                Pasa por encima
            </div>
            div

        </div>
    )
}

export default MiPrimerEstado
