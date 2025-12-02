import React, { useState } from 'react';

const CajaInteractiva = () => {
  // ...aquí irá el código
  const [color, setColor] = useState("DarkOrange");
  return (
    <div
        id='caja-interactiva'
        style={{
            background: color,
        }}
        
        onMouseEnter={e =>setColor("LightSeaGreen")}
        onMouseLeave={e =>setColor("DarkOrange")}
        >
      
    </div>
  );
};

export default CajaInteractiva;