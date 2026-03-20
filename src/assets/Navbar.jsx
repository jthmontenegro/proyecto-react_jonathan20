// Barra de navegación simple con dos botones
// Recibe dos props:
// - seccion: me dice qué pantalla está activa ("tabla" o "cartas")
// - setSeccion: función que me permite cambiar la pantalla activa

function Navbar({ seccion, setSeccion }) {
    return (
        // Contenedor principal del navbar
        // backgroundColor: fondo gris oscuro
        // padding: espacio interno de 10px
        // display: flex -> los botones se ponen uno al lado del otro
        // gap: espacio de 20px entre los botones
        // marginBottom: espacio abajo para separar del contenido
        <div style={{ 
            backgroundColor: "#333", 
            padding: "10px", 
            display: "flex", 
            gap: "20px",
            marginBottom: "20px"
        }}>
            {/* Botón para mostrar la tabla de usuarios */}
            {/* onClick: cuando hago clic, cambio la sección a "tabla" */}
            <button 
                onClick={() => setSeccion("tabla")}
                style={{ 
                    // Si la sección actual es "tabla", fondo gris claro (#555)
                    // Si no, fondo gris oscuro (#222)
                    backgroundColor: seccion === "tabla" ? "#555" : "#222",
                    color: "white",        // texto blanco
                    padding: "8px 16px",   // espacio interno del botón
                    border: "none",        // sin borde
                    cursor: "pointer"      // cursor de mano al pasar por encima
                }}
            >
                Tabla de Usuarios
            </button>

            {/* Botón para mostrar las cartas de personajes */}
            {/* onClick: cuando hago clic, cambio la sección a "cartas" */}
            <button 
                onClick={() => setSeccion("cartas")}
                style={{ 
                    // Si la sección actual es "cartas", fondo gris claro (#555)
                    // Si no, fondo gris oscuro (#222)
                    backgroundColor: seccion === "cartas" ? "#555" : "#222",
                    color: "white",
                    padding: "8px 16px",
                    border: "none",
                    cursor: "pointer"
                }}
            >
                Cartas de Personajes
            </button>
        </div>
    );
}

// Exporto el componente para usarlo en App.jsx
export default Navbar;