import { useParams } from "react-router-dom";
import movies from "../data/movies";

function MovieDetail() {
  const { id } = useParams();

  const movie = movies.find((m) => m.id === Number(id));

  if (!movie) return <h2>Movie not found</h2>;

  return (
    <div>
      <h1>{movie.title}</h1>
      <p>{movie.genre}</p>
      <p>{movie.description}</p>
    </div>
  );
}

export default MovieDetail;