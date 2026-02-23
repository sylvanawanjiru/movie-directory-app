import { Outlet } from "react-router-dom";
import { useState, useEffect } from "react";
import directorsData from "../data/directors.json";

function DirectorContainer() {
  const [directors, setDirectors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading and set data
    try {
      setDirectors(directorsData);
      setLoading(false);
    } catch (error) {
      console.error("Error loading directors:", error);
      setLoading(false);
    }
  }, []);

  if (loading) {
    return <div style={{ color: "white", padding: "40px" }}>Loading...</div>;
  }

  const addDirector = (newDirector) => {
    const director = {
      id: directors.length + 1,
      ...newDirector,
      movies: [],
    };
    setDirectors([...directors, director]);
    return director.id;
  };

  return (
    <div className="director-container">
      <Outlet context={{ directors, setDirectors, addDirector }} />
    </div>
  );
}

export default DirectorContainer;