import React, { useState } from 'react'

const MiPrimerEstadoEjercicio = () => {

    const[nombre,setNombre] = useState("Adrian Villamares");
    const [contador, setContador] = useState(0)

    const cambiarNombre = e =>{
        setNombre(n => n == "Adrian Villamares" ? "Ana Laura Esquivel" : "Adrian Villamares")
    }

    const aumentar = e =>{
        setContador(c => c + 1)
    }

  return (
    <div>
        <h2>Ejercicio de mi primer estado</h2>
        <p>Nombre: <strong>{nombre}</strong></p>
        <p>
            <button onClick={cambiarNombre}>Cambiar Nombre</button>
        </p>
    </div>
  )
}

export default MiPrimerEstadoEjercicio
