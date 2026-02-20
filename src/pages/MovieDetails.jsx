import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchMovieDetails } from "../services/api";

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    fetchMovieDetails(id).then((data) => {
      setMovie(data);

      // check if already favourite
      const favourites =
        JSON.parse(localStorage.getItem("favourites")) || [];

      const exists = favourites.find((m) => m.id === data.id);
      setIsFav(!!exists);
    });
  }, [id]);

  function toggleFavourite(movie) {
    const favourites =
      JSON.parse(localStorage.getItem("favourites")) || [];

    const exists = favourites.find((m) => m.id === movie.id);

    let updated;

    if (exists) {
      // remove
      updated = favourites.filter((m) => m.id !== movie.id);
      setIsFav(false);
    } else {
      // add
      updated = [...favourites, movie];
      setIsFav(true);
    }

    localStorage.setItem("favourites", JSON.stringify(updated));
  }

  if (!movie) return <p>Loading...</p>;

  return (
    <div>
      <h1>{movie.title}</h1>

      <img
        src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
        alt={movie.title}
      />

      <p>Release: {movie.release_date}</p>
      <p>Rating: {movie.vote_average * 10}%</p>
      <p>{movie.overview}</p>

      {/* New button */}
      <button onClick={() => toggleFavourite(movie)}>
        {isFav ? "❤️ Remove from Favourites" : "🤍 Add to Favourites"}
      </button>
    </div>
  );
}
