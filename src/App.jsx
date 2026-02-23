import { Routes, Route, Navigate } from "react-router-dom";
import NavBar from "./components/NavBar";
import DirectorContainer from "./components/DirectorContainer";
import DirectorList from "./components/DirectorList";
import DirectorCard from "./components/DirectorCard";
import MovieList from "./components/MovieList";
import MovieCard from "./components/MovieCard";
import ErrorPage from "./components/ErrorPage";

function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<Navigate to="/directors" />} />
        
        <Route path="/directors" element={<DirectorContainer />}>
          <Route index element={<DirectorList />} />
          <Route path=":directorId" element={<DirectorCard />}>
            <Route index element={<MovieList />} />
            <Route path="movies/:movieId" element={<MovieCard />} />
          </Route>
        </Route>
        
        <Route path="*" element={<ErrorPage />} />
      </Routes>
    </>
  );
}

export default App;