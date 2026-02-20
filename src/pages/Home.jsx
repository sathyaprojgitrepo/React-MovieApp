import { useEffect, useState } from "react";
import { fetchMovies } from "../services/api";
import MovieGrid from "../components/MovieGrid";

export default function Home() {
  const [category, setCategory] = useState("popular");
  const [movies, setMovies] = useState([]);

  // Load movies based on category selection
  useEffect(() => {
    async function loadMovies() {
      try {
        const data = await fetchMovies(category);
        setMovies(data?.results?.slice(0, 12) || []);
      } catch (err) {
        console.error("Error loading category movies:", err);
      }
    }
    loadMovies();
  }, [category]);

  return (
    <main>
      <div className="nav-category-buttons">
        <button 
          className={category === "popular" ? "active" : ""} 
          onClick={() => setCategory("popular")}
        >
          Popular
        </button>
        <button 
          className={category === "top_rated" ? "active" : ""} 
          onClick={() => setCategory("top_rated")}
        >
          Top Rated
        </button>
        <button 
          className={category === "now_playing" ? "active" : ""} 
          onClick={() => setCategory("now_playing")}
        >
          Now Playing
        </button>
        <button 
          className={category === "upcoming" ? "active" : ""} 
          onClick={() => setCategory("upcoming")}
        >
          Upcoming
        </button>
      </div>

      <MovieGrid movies={movies} />
    </main>
  );
}