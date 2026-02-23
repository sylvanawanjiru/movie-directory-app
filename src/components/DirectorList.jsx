import { Link, useOutletContext } from "react-router-dom";
import DirectorForm from "./DirectorForm";

function DirectorList() {
  const context = useOutletContext();
  
  if (!context) {
    return <div style={{ color: "white", padding: "40px" }}>Error: Context not found</div>;
  }

  const { directors, addDirector } = context;

  if (!directors || directors.length === 0) {
    return <div style={{ color: "white", padding: "40px" }}>No directors found</div>;
  }

  return (
    <div className="director-list">
      <h2>Directors</h2>
      <div className="directors-grid">
        {directors.map((director) => (
          <Link
            key={director.id}
            to={`/directors/${director.id}`}
            className="director-link"
          >
            <div className="director-card-preview">
              <h3>{director.name}</h3>
              <p>{director.movies ? director.movies.length : 0} movies</p>
            </div>
          </Link>
        ))}
      </div>
      <DirectorForm onAddDirector={addDirector} />
    </div>
  );
}

export default DirectorList;