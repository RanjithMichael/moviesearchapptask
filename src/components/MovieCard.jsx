function MovieCard({ movie }) {
  return (
    <div className="bg-white shadow-md rounded overflow-hidden">
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Image"}
        alt={movie.Title}
        className="w-full h-72 object-cover"
      />
      <div className="p-3">
        <h2 className="text-lg font-semibold">{movie.Title}</h2>
        <p className="text-sm text-gray-600">Year: {movie.Year}</p>
        <p className="text-sm text-gray-600">Type: {movie.Type}</p>
      </div>
    </div>
  );
}

export default MovieCard;
