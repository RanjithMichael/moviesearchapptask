import { useState, useEffect } from 'react';
import { fetchMovies } from '../services/omdbApi';
import SearchBar from '../components/SearchBar';
import MovieCard from '../components/MovieCard';
import FilterDropdown from '../components/FilterDropdown';
import Pagination from '../components/Pagination';

export default function SearchPage() {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState('batman');
  const [type, setType] = useState('');
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [error, setError] = useState('');

  const handleSearch = (q) => {
    setQuery(q);
    setPage(1);
  };

  const handleFilter = (t) => {
    setType(t);
    setPage(1);
  };

  useEffect(() => {
    const loadMovies = async () => {
      try {
        const data = await fetchMovies(query, page, type);
        if (data.Response === 'True') {
          setMovies(data.Search);
          setTotalResults(Number(data.totalResults));
          setError('');
        } else {
          setMovies([]);
          setTotalResults(0);
          setError(data.Error);
        }
      } catch (err) {
        setError('Something went wrong.');
      }
    };
    loadMovies();
  }, [query, page, type]);

  const totalPages = Math.ceil(totalResults / 10);

  return (
    <div className="p-4">
      <div className="flex justify-center">
        <SearchBar onSearch={handleSearch} />
        <FilterDropdown selectedType={type} onChange={handleFilter} />
      </div>
      {error ? (
        <p className="text-center text-red-500 mt-4">{error}</p>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
            {movies.map((movie) => (
              <MovieCard key={movie.imdbID} movie={movie} />
            ))}
          </div>
          {totalPages > 1 && (
            <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
          )}
        </>
      )}
    </div>
  );
}