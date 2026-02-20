const API_KEY = "3ad35b6326b00a14e3a1f1fb9f2678d7";
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

// Fetch movie lists 
export async function fetchMovies(category = "popular") {
  const response = await fetch(
    `${BASE_URL}/movie/${category}?api_key=${API_KEY}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch movies");
  }

  return response.json();
}

// Fetch single movie details
export async function fetchMovieDetails(id) {
  const response = await fetch(
    `${BASE_URL}/movie/${id}?api_key=${API_KEY}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch movie details");
  }

  return response.json();
}

// full poster image URL
export function getImageUrl(path) {
  if (!path) return null;
  return `${IMAGE_BASE_URL}${path}`;
}

// Search movies
export async function searchMovies(query) {
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`
  );

  if (!response.ok) {
    throw new Error("Failed to search movies");
  }

  return response.json();
}