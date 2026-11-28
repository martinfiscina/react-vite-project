import { useState } from 'react';

export function SearchBar({ onSearch }) {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    // Dispara el evento hacia el componente padre
    onSearch(inputValue.trim());
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}
    >
      <input
        type="text"
        placeholder="Ej: Inception, Matrix, Batman..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        style={{ padding: '8px', flex: 1 }}
      />
      <button type="submit" style={{ padding: '8px 16px', cursor: 'pointer' }}>
        Buscar
      </button>
    </form>
  );
}
