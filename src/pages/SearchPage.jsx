import { useEffect, useState } from 'react';
import SearchBar from '../components/SearchBar';
import MovieCard from '../components/MovieCard';
import { fetchMovies } from '../services/omdbApi';

export default function SearchPage() {
  const [searchTerm, setSearchTerm] = useState('avengers');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false); // 👈 Loading state
  const [error, setError] = useState(null);

  const handleSearch = async (query) => {
    setSearchTerm(query);
  };

  useEffect(() => {
    const getMovies = async () => {
      setLoading(true);  // 👈 Start loading
      setError(null);
      try {
        const data = await fetchMovies(searchTerm);
        setMovies(data);
      } catch (err) {
        setError('Failed to fetch movies.');
      } finally {
        setLoading(false); // 👈 End loading
      }
    };
    getMovies();
  }, [searchTerm]);

  return (
    <div className="p-4">
      <SearchBar onSearch={handleSearch} />
      
      {loading && (
        <div className="text-center text-xl text-gray-600 my-4 animate-pulse">
          🔄 Loading movies...
        </div>
      )}

      {error && (
        <div className="text-center text-red-500 my-4">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {!loading && movies?.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
}
