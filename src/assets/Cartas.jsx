// Importo useState para guardar los datos que vienen de la API
// Importo useEffect para que la función se ejecute automáticamente cuando carga la página
import { useState, useEffect } from "react";

function Cartas() {
    // useState
    // Creo una variable llamada "personajes" que empieza como un arreglo vacío []
    // setPersonajes es la función que uso para guardar los datos cuando lleguen de la API
    const [personajes, setPersonajes] = useState([]);

    //  Función que trae los datos 
    // Esta función se encarga de pedir los datos a la API de Rick and Morty
    function obtenerPersonajes() {
        // fetch es la función que va a internet a buscar los datos
        // Esta es la URL de la API que devuelve todos los personajes
        fetch("https://rickandmortyapi.com/api/character")
            // .then() se ejecuta cuando llega la respuesta del servidor
            // res es la respuesta que llegó
            // .json() convierte la respuesta en un objeto que JavaScript entiende
            .then(function(res) {
                return res.json();
            })
            // Este .then se ejecuta después de convertir los datos
            // data ya es un objeto con todos los personajes
            .then(function(data) {
                // data.results es el arreglo que contiene todos los personajes
                // .slice(0, 9) significa: toma desde el índice 0 hasta el 9 (primeros 9 personajes)
                // setPersonajes guarda esos 9 personajes en el estado
                setPersonajes(data.results.slice(0, 9));
            });
    }

    // useEffect 
    // useEffect se ejecuta cuando el componente se carga por primera vez
    // El arreglo vacío [] significa que solo se ejecuta UNA VEZ al inicio
    useEffect(function() {
        obtenerPersonajes(); // Llamo a la función que trae los datos
    }, []);

    // Lo que se muestra en pantalla 
    return (
        <div>
            {/* Título de la sección */}
            <h2>Cartas de Personajes - Rick and Morty</h2>
            
            {/* Contenedor de las cartas */}
            {/* display: flex -> pone las cartas una al lado de otra */}
            {/* flexWrap: wrap -> si no caben, las baja a la siguiente línea */}
            {/* gap: 20px -> espacio de 20px entre cada carta */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
                
                {/*  map  */}
                {/* map recorre el arreglo "personajes" uno por uno */}
                {/* Por cada personaje, crea una carta (un div con los datos) */}
                {personajes.map(function(p) {
                    return (
                        // Cada carta tiene un key único (p.id) para que React la identifique
                        <div key={p.id} style={{ 
                            border: "1px solid #ccc",   // borde gris alrededor de la carta
                            padding: "10px",            // espacio interno de 10px
                            width: "180px",             // ancho fijo de 180px
                            borderRadius: "8px"         // esquinas redondeadas
                        }}>
                            {/* Imagen del personaje */}
                            {/* src: p.image es la URL de la imagen */}
                            {/* alt: texto alternativo por si no carga la imagen */}
                            <img src={p.image} alt={p.name} style={{ width: "100%" }} />
                            
                            {/* Nombre del personaje */}
                            <h3>{p.name}</h3>
                            
                            {/* Especie: Human, Alien, etc. */}
                            <p>Especie: {p.species}</p>
                            
                            {/* Estado: Alive, Dead, unknown */}
                            <p>Estado: {p.status}</p>
                            
                            {/* Género: Male, Female, etc. */}
                            <p>Género: {p.gender}</p>
                        </div>
                    );
                })}
            </div>
            
            {/* Muestro cuántos personajes se cargaron */}
            <p>Total personajes: {personajes.length}</p>
            
            {/* Indico de dónde vienen los datos */}
            <p>API: Rick and Morty</p>
        </div>
    );
}

// Exporto el componente para usarlo en App.jsx
export default Cartas;