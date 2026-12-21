# R&M Wiki — Rick and Morty

**R&M Wiki** es una página web interactiva inspirada en el universo de Rick and Morty.

La web permite explorar información sobre personajes, episodios, lugares y objetos de la serie, además de consultar personajes mediante la API pública de Rick and Morty.

## Funcionalidades

- **Página de inicio:** muestra artículos destacados sobre personajes, episodios, lugares y objetos del multiverso.
- **Sistema de favoritos:** permite marcar y desmarcar artículos favoritos, actualizando un contador dinámico.
- **Búsqueda de personajes:** permite buscar personajes por nombre o identificador mediante una API externa.
- **Personajes aleatorios:** genera un identificador aleatorio y consulta la API para mostrar un personaje.
- **Fichas informativas:** muestra imágenes, descripciones y características de los artículos destacados.
- **Formulario de contribución:** interfaz para proponer mejoras o nuevos artículos, incluyendo categorías y niveles de spoilers.
- **Página informativa:** presenta el proyecto y las normas de contribución.

## Tecnologías utilizadas

- **HTML5:** estructura y contenido de las diferentes páginas.
- **CSS3:** diseño visual, distribución de elementos, animaciones y efectos interactivos.
- **JavaScript:** gestión de eventos, manipulación del DOM, sistema de favoritos y búsquedas dinámicas.
- **Fetch API:** realización de peticiones HTTP para obtener información de personajes.
- **JSON:** procesamiento de los datos recibidos desde la API.

## Integración con API

El proyecto utiliza la [Rick and Morty API](https://rickandmortyapi.com/) para obtener información actualizada de los personajes.

Las consultas permiten recuperar y mostrar dinámicamente el nombre, la imagen, la especie y el estado de cada personaje.

## Estructura del proyecto

- `index.html` — Página principal con artículos destacados.
- `buscar_personaje.html` — Búsqueda y generación de personajes aleatorios.
- `detalle.html` — Fichas informativas de los artículos.
- `contribuir.html` — Formulario para proponer mejoras.
- `sobre_nosotros.html` — Información sobre la wiki.
- `css/styles.css` — Estilos de la web.
- `js/script.js` — Lógica e interactividad.
- `img/` — Recursos gráficos del proyecto.

## Cómo ejecutar el proyecto

1. Clonar o descargar el repositorio.
2. Abrir la carpeta del proyecto en Visual Studio Code.
3. Ejecutar `index.html` con un navegador o mediante Live Server.
4. Disponer de conexión a Internet para utilizar la búsqueda de personajes mediante la API.


**Nota:** El formulario de contribución es una demostración de interfaz y no almacena las propuestas en una base de datos.