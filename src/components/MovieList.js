import React, { useEffect, useState } from "react";
import MovieCard from "./MovieCard";

const MovieList = () => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const data = [
      {
        title: "Inside Out 2",
        description: "Pixar sequel explores teenage anxiety.",
        posterURL: "https://m.media-amazon.com/images/M/MV5BZDQzMGRkYjUt.jpg",
        rating: 8.5,
      },
      {
        title: "Deadpool & Wolverine",
        description: "R-rated superhero action-comedy.",
        posterURL: "https://m.media-amazon.com/images/M/MV5BZjFkNzFlMTQt.jpg",
        rating: 8.0,
      },
      {
        title: "Moana 2",
        description: "Disney’s sequel sailing adventure.",
        posterURL: "https://m.media-amazon.com/images/M/MV5BNzFhYzFmNTAt.jpg",
        rating: 7.8,
      },
      {
        title: "Despicable Me 4",
        description: "Minions return in animated comedy.",
        posterURL: "https://m.media-amazon.com/images/M/MV5BM2NlOTQ5ZGUt.jpg",
        rating: 7.0,
      },
      {
        title: "Wicked",
        description: "Broadway musical fantasy on screen.",
        posterURL: "https://m.media-amazon.com/images/M/MV5BNWQ0OTZmYmQt.jpg",
        rating: 7.5,
      },
      {
        title: "Mufasa: The Lion King",
        description: "Origin story in the Lion King universe.",
        posterURL: "https://m.media-amazon.com/images/M/MV5BZTc4ZTI3NDQt.jpg",
        rating: 7.2,
      },
      {
        title: "Dune: Part Two",
        description: "Sci-fi epic continues desert saga.",
        posterURL: "https://m.media-amazon.com/images/M/MV5BNDk0Y2YxZDIt.jpg",
        rating: 8.3,
      },
      {
        title: "Godzilla x Kong: The New Empire",
        description: "Monster showdown blockbuster.",
        posterURL: "https://m.media-amazon.com/images/M/MV5BODViYWJjN2Yt.jpg",
        rating: 7.4,
      },
      {
        title: "Kung Fu Panda 4",
        description: "Animated martial arts comedy sequel.",
        posterURL: "https://m.media-amazon.com/images/M/MV5BYTQ5ODZkZDMt.jpg",
        rating: 7.1,
      },
      {
        title: "Sonic the Hedgehog 3",
        description: "Speedy sequel full of action.",
        posterURL: "https://m.media-amazon.com/images/M/MV5BNDNhZDJlYmYt.jpg",
        rating: 6.8,
      },
    ];

    setMovies(data);
  }, []);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      {movies.map((movie, i) => (
        <MovieCard key={i} movie={movie} />
      ))}
    </div>
  );
};

export default MovieList;
