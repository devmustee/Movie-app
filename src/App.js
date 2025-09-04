import React, { useState } from "react";
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";

const App = () => {
  const [movies, setMovies] = useState([
    {
      title: "Inception",
      description: "A thief enters dreams to steal secrets.",
      posterURL: "https://m.media-amazon.com/images/I/51xJcV-MXSL._AC_.jpg",
      rating: 5,
    },
    {
      title: "Breaking Bad",
      description: "A chemistry teacher turns to crime.",
      posterURL: "https://m.media-amazon.com/images/I/81M4hCkQztL._AC_SL1500_.jpg",
      rating: 4,
    },
  ]);

  const [filterTitle, setFilterTitle] = useState("");
  const [filterRate, setFilterRate] = useState(0);

  const [newMovie, setNewMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: 0,
  });

  const addMovie = () => {
    if (newMovie.title && newMovie.posterURL) {
      setMovies([...movies, newMovie]);
      setNewMovie({ title: "", description: "", posterURL: "", rating: 0 });
    }
  };

  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(filterTitle.toLowerCase()) &&
      movie.rating >= filterRate
  );

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">My Movie App</h1>

      <Filter setFilterTitle={setFilterTitle} setFilterRate={setFilterRate} />

      <div className="mb-6 flex flex-col gap-2">
        <input
          type="text"
          placeholder="Title"
          className="p-2 border rounded-lg"
          value={newMovie.title}
          onChange={(e) => setNewMovie({ ...newMovie, title: e.target.value })}
        />
        <input
          type="text"
          placeholder="Description"
          className="p-2 border rounded-lg"
          value={newMovie.description}
          onChange={(e) => setNewMovie({ ...newMovie, description: e.target.value })}
        />
        <input
          type="text"
          placeholder="Poster URL"
          className="p-2 border rounded-lg"
          value={newMovie.posterURL}
          onChange={(e) => setNewMovie({ ...newMovie, posterURL: e.target.value })}
        />
        <input
          type="number"
          placeholder="Rating"
          className="p-2 border rounded-lg"
          value={newMovie.rating}
          onChange={(e) => setNewMovie({ ...newMovie, rating: Number(e.target.value) })}
        />
        <button onClick={addMovie} className="p-2 bg-blue-500 text-white rounded-lg">
          Add Movie
        </button>
      </div>

      <MovieList movies={filteredMovies} />
    </div>
  );
};

export default App;
