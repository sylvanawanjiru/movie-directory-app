import { Link, useOutletContext } from 'react-router-dom';
import MovieForm from './MovieForm';

function MovieList() {
  const { director, addMovie } = useOutletContext();

  return (
    <div className="movie-list">
      <h3>Movies by {director.name}</h3>
      
      <div className="movies-grid">
        {director.movies?.map(movie => (
          <Link 
            key={movie.id} 
            to={`/directors/${director.id}/movies/${movie.id}`}
            className="movie-link"
          >
            <div className="movie-card-preview">
              <h4>{movie.title}</h4>
              <p>{movie.year}</p>
            </div>
          </Link>
        ))}
      </div>

      <MovieForm onAddMovie={addMovie} />
    </div>
  );
}

export default MovieList;