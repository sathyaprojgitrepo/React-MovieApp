import { useEffect, useState } from "react";
import MovieGrid from "../components/MovieGrid";

export default function Favourites() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("favourites");

      if (!saved) {
        setMovies([]);
        return;
      }

      const parsed = JSON.parse(saved);

   
      if (Array.isArray(parsed)) {
        setMovies(parsed);
      } else {
        setMovies([]);
      }
    } catch (err) {
      console.error("localStorage parse error:", err);
      setMovies([]);
    }
  }, []);

  if (movies.length === 0) {
    return <p>No favourite movies yet.</p>;
  }

  return (
    <div>
      <h2>My Favourites</h2>
      <MovieGrid movies={movies} />
    </div>
  );
}
