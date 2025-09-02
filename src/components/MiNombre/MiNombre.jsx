import React, { useState } from "react";
import styles from "./MiNombre.module.css";

export default function MiNombre({ children }) {
  const [nombre, setNombre] = useState("");

  return (
    <div className={styles.container}>
        { children }
        <input
            className={styles.input}
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Escribe tu nombre"
        />
        <p className={styles.greeting}>
            {nombre ? `¡Hola, ${nombre}!` : 'Escribe tu nombre para saludarte'}
        </p>
    </div>
  );
}