import { Link } from "react-router-dom";
import { useState } from "react";
import { toggleFavourite, isFavourite } from "../utilities/favourites";

const IMG = "https://image.tmdb.org/t/p/w500";

export default function MovieGrid({ movies }) {
  const [, forceUpdate] = useState(0);

  function handleFav(e, movie) {
    e.preventDefault(); 
    toggleFavourite(movie);
    forceUpdate(v => v + 1); 
  }

  return (
    <div className="movie-grid">
      {movies.map(movie => (
        <Link
          to={`/movie/${movie.id}`}
          key={movie.id}
          className="movie-card"
        >
          <div className="poster-wrapper">
            <img
              src={
                movie.poster_path
                  ? IMG + movie.poster_path
                  : "https://via.placeholder.com/500x750?text=No+Image"
              }
              alt={movie.title}
            />

            {/* Fav button */}
            <button
              className={`fav-btn ${isFavourite(movie.id) ? "active" : ""}`}
              onClick={(e) => handleFav(e, movie)}
            >
              ♥
            </button>
          </div>

          <div className="movie-title">{movie.title}</div>
        </Link>
      ))}
    </div>
  );
}
