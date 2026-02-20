const KEY = "favourites";

export function getFavourites() {
  return JSON.parse(localStorage.getItem(KEY)) || [];
}

export function isFavourite(id) {
  const favs = getFavourites();
  return favs.some(m => m.id === id);
}

export function toggleFavourite(movie) {
  const favs = getFavourites();

  const exists = favs.some(m => m.id === movie.id);

  let updated;

  if (exists) {
    updated = favs.filter(m => m.id !== movie.id);
  } else {
    updated = [...favs, movie];
  }

  localStorage.setItem(KEY, JSON.stringify(updated));
}
