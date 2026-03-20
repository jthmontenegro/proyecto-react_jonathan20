import { useState } from "react";
import Navbar from "./assets/Navbar";
import Tabla from "./assets/Tabla";
import Cartas from "./assets/Cartas";

function App() {
    // Estado para saber qué mostrar: "tabla" o "cartas"
    const [seccion, setSeccion] = useState("tabla");

    return (
        <div style={{ padding: "20px" }}>
            <h1>trabajo jonathan Apis</h1>
            
            {/* Barra de navegación */}
            <Navbar seccion={seccion} setSeccion={setSeccion} />
            
            {/* Mostrar tabla o cartas según el estado */}
            {seccion === "tabla" ? <Tabla /> : <Cartas />}
        </div>
    );
}

export default App;