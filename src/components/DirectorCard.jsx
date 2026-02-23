import { Outlet, useParams, useOutletContext } from "react-router-dom";
import MovieList from "./MovieList";
import MovieForm from "./MovieForm";

export default function DirectorCard() {
  const { id } = useParams();
  const { directors, setDirectors } = useOutletContext();
  const director = directors.find((d) => d.id === id);

  if (!director) return <p>Director not found</p>;

  return (
    <div className="container">
      <h2>{director.name}</h2>
      <MovieForm director={director} directors={directors} setDirectors={setDirectors} />
      <MovieList movies={director.movies} directorId={id} />
      <Outlet context={{ directors, setDirectors, director }} />
    </div>
  );
}