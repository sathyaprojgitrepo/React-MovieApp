import { useState } from "react";

export default function Search({ results, query, setQuery, onSelect }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="search-wrapper">
      <div className="search-box">
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          placeholder="Search for a movie"
        />

        {query && (
          <button
            className="clear-btn"
            onClick={() => {
              setQuery("");
              setOpen(false);
            }}
          >
            ✕
          </button>
        )}
      </div>

      {open && results?.length > 0 && (
        <div className="search-dropdown">
          {results.map((movie) => (
            <div
              key={movie.id}
              className="search-item"
              onClick={() => {
                onSelect(movie);
                setOpen(false);
              }}
            >
              <img
                src={
                  movie.poster_path
                    ? `https://image.tmdb.org/t/p/w92${movie.poster_path}`
                    : ""
                }
                alt=""
              />

              <div>
                <div className="title">{movie.title}</div>
                <div className="year">
                  {movie.release_date?.slice(0, 4) || "—"}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}