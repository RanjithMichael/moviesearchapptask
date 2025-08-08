import { useState, useEffect } from "react";
import { searchMovies } from "../services/omdbApi";
import MovieCard from "../components/MovieCard";
import FilterDropdown from "../components/FilterDropdown";
import Pagination from "../components/Pagination";

export default function SearchPage() {
  const [query, setQuery] = useState("Avengers");
  const [movies, setMovies] = useState([]);
  const [type, setType] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  const fetchMovies = async () => {
    if (!query.trim()) return;
    const data = await searchMovies(query, currentPage, type);
    setMovies(data.Search || []);
    setTotalResults(Number(data.totalResults) || 0);
  };

  useEffect(() => {
    fetchMovies();
  }, [currentPage, type]);

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchMovies();
  };

  return (
    <div className="p-4">
      <form onSubmit={handleSearch} className="flex gap-2 mb-4">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search movies..."
          className="border rounded px-2 py-1 flex-grow"
        />
        <FilterDropdown selectedType={type} onChange={setType} />
        <button className="bg-blue-500 text-white px-3 py-1 rounded">Search</button>
      </form>

      {movies.length > 0 ? (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {movies.map((movie) => (
              <MovieCard key={movie.imdbID} movie={movie} />
            ))}
          </div>
          <Pagination
            currentPage={currentPage}
            totalResults={totalResults}
            onPageChange={setCurrentPage}
          />
        </>
      ) : (
        <p>No movies found.</p>
      )}
    </div>
  );
}

