import tmdbLogo from "../assets/tmdb-logo.svg";

export default function About() {
  return (
    <div className="about">
      <h1>About This App</h1>

      <p>
        This movie app allows users to browse and favourite movies using data from The Movie Database.
      </p>

      <p>
        This product uses the TMDb API but is not endorsed or certified by TMDb.
      </p>

      <div className="tmdb-logo">
        <img src={tmdbLogo} alt="TMDb Logo" width="140" />
      </div>
     
    </div>
  );
}