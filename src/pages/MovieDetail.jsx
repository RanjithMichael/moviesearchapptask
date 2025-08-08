import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getMovieDetail } from "../services/omdbApi";

export default function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    getMovieDetail(id).then(setMovie);
  }, [id]);

  if (!movie) return <p className="p-4">Loading...</p>;

  return (
    <div className="p-4">
      <Link to="/" className="text-blue-500 underline mb-4 inline-block">
        ← Back to Search
      </Link>
      <div className="flex flex-col md:flex-row gap-4">
        <img src={movie.Poster} alt={movie.Title} className="w-64 h-auto" />
        <div>
          <h1 className="text-2xl font-bold">{movie.Title}</h1>
          <p className="text-gray-600">{movie.Year} • {movie.Runtime}</p>
          <p className="mt-2">{movie.Plot}</p>
          <p className="mt-2"><strong>Genre:</strong> {movie.Genre}</p>
          <p><strong>Director:</strong> {movie.Director}</p>
          <p><strong>Actors:</strong> {movie.Actors}</p>
        </div>
      </div>
    </div>
  );
}
