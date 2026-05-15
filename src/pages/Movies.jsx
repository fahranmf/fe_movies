import { useState } from "react";
import { Link } from "react-router-dom";
import moviesData from "../data/movies";

function Movies() {
  const [search, setSearch] = useState("");

  const filteredMovies = moviesData.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>Movie List</h1>

      <input
        type="text"
        placeholder="Search movie..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredMovies.map((movie) => (
        <div key={movie.id}>
          <h3>{movie.title}</h3>
          <Link to={`/movies/${movie.id}`}>View Detail</Link>
        </div>
      ))}
    </div>
  );
}

export default Movies;