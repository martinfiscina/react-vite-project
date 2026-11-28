export function ResultCard({ movie }) {
  if (!movie) return null;

  return (
    <article style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '16px', maxWidth: '300px' }}>
      <img 
        src={movie.Poster !== 'N/A' ? movie.Poster : 'https://placeholder.com'} 
        alt={`Póster de ${movie.Title}`} 
        style={{ width: '100%', borderRadius: '4px' }}
      />
      <h2 style={{ margin: '12px 0 4px' }}>{movie.Title}</h2>
      <p style={{ margin: 0, color: '#666' }}>Año: {movie.Year}</p>
      <p style={{ margin: '4px 0 0', fontSize: '0.9rem' }}>Tipo: {movie.Type}</p>
    </article>
  );
}
