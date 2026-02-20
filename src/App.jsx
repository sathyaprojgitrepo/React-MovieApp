import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import { useState, useEffect, useCallback } from "react";
import { searchMovies } from "./services/api";
import "./App.css";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import MovieDetails from "./pages/MovieDetails";
import Favourites from "./pages/Favourites";
import Search from "./components/Search";

function AppContent() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const loadSearch = async () => {
      try {
        const data = await searchMovies(query);
        setResults(data?.results?.slice(0, 6) || []);
      } catch (err) {
        console.error(err);
      }
    };

    const timer = setTimeout(loadSearch, 400);

    return () => clearTimeout(timer);
  }, [query]);

  const handleSelectMovie = useCallback((movie) => {
    if (movie?.id) {
      setQuery("");
      setResults([]);
      navigate(`/movie/${movie.id}`);
    }
  }, [navigate]);

  return (
    <div className="app-layout">
      <Header />
      <main className="app-content">
        <div className="global-search-container">
          <Search
            results={results}
            query={query}
            setQuery={setQuery}
            onSelect={handleSelectMovie}
          />
        </div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/favourites" element={<Favourites />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}