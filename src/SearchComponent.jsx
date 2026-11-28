import { useState, useEffect } from 'react';
import { SearchBar } from './SearchBar';
import { ResultCard } from './ResultCard';
const API_KEY = '392128e5';

export function SearchComponent(){

    const [query, setQuery] = useState('Batman'); // Búsqueda inicial por defecto
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

  useEffect(() => {
    if (!query) return;

    // Controlador para cancelar peticiones si el usuario busca muy rápido
    const controller = new AbortController();

    const fetchMovies = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(
            query
          )}`,
          { signal: controller.signal }
        );
        const data = await response.json();

        if (data.Response === 'True') {
          setMovies(data.Search);
        } else {
          setMovies([]);
          setError(data.Error || 'No se encontraron resultados.');
        }
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError('Error al conectar con el servidor.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();

    // Función de limpieza del ciclo de vida (Cleanup)
    return () => controller.abort();
  }, [query]); // El efecto se ejecuta cada vez que 'query' cambia

    
    return <>
    <h1>Buscador de Películas</h1>

    {/* Pasamos la función actualizadora como prop (Evento) */}
    <SearchBar onSearch={(newQuery) => setQuery(newQuery)} />

    {/* Estados de UI */}
    {loading && <p>Cargando películas...</p>}
    {error && <p style={{ color: 'red' }}>{error}</p>}

    {/* Renderizado de lista pasando props a los hijos */}
    <section
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
        gap: '16px',
      }}
    >
      {!loading &&
        !error &&
        movies.map((movie) => (
          <ResultCard key={movie.imdbID} movie={movie} />
        ))}
    </section>
    {!loading && !error && movies.length === 0 && (
      <p>No se encontraron películas para tu búsqueda.</p>
    )}
       </>
}