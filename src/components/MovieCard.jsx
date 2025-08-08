
import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
  return (
    <div className="border rounded p-2 shadow hover:shadow-lg transition">
      <img src={movie.Poster} alt={movie.Title} className="w-full h-64 object-cover" />
      <h3 className="font-bold mt-2">{movie.Title}</h3>
      <p className="text-sm text-gray-500">{movie.Year}</p>
      <Link
        to={`/movie/${movie.imdbID}`}
        className="block mt-2 bg-blue-500 text-white px-3 py-1 rounded text-center"
      >
        View Details
      </Link>
    </div>
  );
}
