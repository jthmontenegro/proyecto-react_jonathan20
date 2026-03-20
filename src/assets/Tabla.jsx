// Importo useState para guardar los datos que vienen de la API
// Importo useEffect para que la función se ejecute automáticamente cuando carga la página
import { useState, useEffect } from "react";

function Tabla() {
    //useState
    // Creo una variable llamada "usuarios" que empieza como un arreglo vacío []
    // setUsuarios es la función que uso para guardar los datos cuando lleguen de la API
    const [usuarios, setUsuarios] = useState([]);

    //  Función que trae los datos
    // Esta función se encarga de pedir los datos a la API de JSONPlaceholder
    function obtenerUsuarios() {
        // fetch es la función que va a internet a buscar los datos
        // Esta es la URL de la API que devuelve una lista de usuarios
        fetch("https://jsonplaceholder.typicode.com/users")
            // .then() se ejecuta cuando llega la respuesta del servidor
            // res es la respuesta que llegó
            // .json() convierte la respuesta en un objeto que JavaScript entiende
            .then(function(res) {
                return res.json();
            })
            // Este .then se ejecuta después de convertir los datos
            // data ya es un arreglo con todos los usuarios
            .then(function(data) {
                // .slice(0, 8) significa: toma desde el índice 0 hasta el 8 (primeros 8 usuarios)
                // setUsuarios guarda esos 8 usuarios en el estado
                setUsuarios(data.slice(0, 8));
            });
    }

    // useEffect
    // useEffect se ejecuta cuando el componente se carga por primera vez
    // El arreglo vacío [] significa que solo se ejecuta UNA VEZ al inicio
    useEffect(function() {
        obtenerUsuarios(); // Llamo a la función que trae los datos
    }, []);

    // Lo que se muestra en pantalla
    return (
        <div>
            {/* Título de la tabla */}
            <h2>Tabla de Usuarios</h2>
            
            {/* Tabla con bordes */}
            {/* width: 100% -> ocupa todo el ancho disponible */}
            {/* borderCollapse: collapse -> los bordes se juntan para verse más ordenados */}
            <table border="1" style={{ width: "100%", borderCollapse: "collapse" }}>
                
                {/* CABECERA DE LA TABLA */}    
                {/* thead es la parte de arriba de la tabla donde van los títulos */}
                <thead>
                    <tr>
                        {/* Cada th es una celda de título */}
                        <th>ID</th>           {/* Columna para el ID del usuario */}
                        <th>Nombre</th>       {/* Columna para el nombre completo */}
                        <th>Usuario</th>      {/* Columna para el nombre de usuario */}
                        <th>Email</th>        {/* Columna para el correo electrónico */}
                        <th>Ciudad</th>       {/* Columna para la ciudad */}
                    </tr>
                </thead>
                
                {/* CUERPO DE LA TABLA */}
                {/* tbody es donde van los datos */}
                <tbody>
                    {/*  map  */}
                    {/* map recorre el arreglo "usuarios" uno por uno */}
                    {/* Por cada usuario, crea una fila (tr) con sus datos */}
                    {usuarios.map(function(u) {
                        return (
                            // Cada fila tiene un key único (u.id) para que React la identifique
                            <tr key={u.id}>
                                {/* Muestro el ID del usuario */}
                                <td>{u.id}</td>
                                
                                {/* Muestro el nombre completo */}
                                <td>{u.name}</td>
                                
                                {/* Muestro el nombre de usuario (username) */}
                                <td>{u.username}</td>
                                
                                {/* Muestro el email */}
                                <td>{u.email}</td>
                                
                                {/* Muestro la ciudad */}
                                {/* u.address.city: dentro de address está la ciudad */}
                                <td>{u.address.city}</td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
            
            {/* Muestro cuántos usuarios se cargaron */}
            <p>Total usuarios: {usuarios.length}</p>
            
            {/* Indico de dónde vienen los datos */}
            <p>API: JSONPlaceholder</p>
        </div>
    );
}

// Exporto el componente para usarlo en App.jsx
export default Tabla;