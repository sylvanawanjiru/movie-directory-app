import { useParams, useOutletContext } from "react-router-dom";

export default function MovieCard() {
  const { directorId, movieId } = useParams();
  const { directors } = useOutletContext();

  const director = directors.find((d) => d.id === directorId);
  const movie = director?.movies.find((m) => m.id === movieId);

  if (!movie) return <p>Movie not found</p>;

  return (
    <div className="container">
      <h2>{movie.title}</h2>
      <p>Directed by {director.name}</p>
    </div>
  );
}