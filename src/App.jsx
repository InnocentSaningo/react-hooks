import React, { useState } from "react";
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";
import AddMovie from "./components/AddMovie";
import "./App.css";

const App = () => {
  const [movies, setMovies] = useState([
    {
      title: "John Wick",
      description:
        "An ex-hitman comes out of retirement to track down the gangsters that took everything from him.",
      posterURL: "/images/john.jpg", // Updated path
      rating: 5,
    },
    {
      title: "superman",
      description:
        "Clark Kent, one of the last of an extinguished race disguised as an unremarkable human, is forced to reveal his identity when Earth is invaded.",
      posterURL: "/images/Superman Poster!.jpg", // Updated paths
      rating: 5,
    },
    {
      title: "john wick 2",
      description:
        "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
      posterURL: "/images/jw.jpg", // Updated path
      rating: 4,
    },
    {
      title: "breaking bad",
      description:
        "When Walter White, a high school chemistry teacher turned methamphetamine manufacturer, is diagnosed with terminal cancer, he teams up with former student Jesse Pinkman to secure his family's financial future.",
      posterURL: "/images/bad.jpg", // Updated path
      rating: 5,
    },
  ]);

  const [titleFilter, setTitleFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState("");

  const handleAddMovie = (newMovie) => {
    setMovies([...movies, { ...newMovie, rating: Number(newMovie.rating) }]);
  };

  const filteredMovies = movies.filter((movie) => {
    return (
      movie.title.toLowerCase().includes(titleFilter.toLowerCase()) &&
      (ratingFilter === "" || movie.rating >= Number(ratingFilter))
    );
  });

  return (
    <div className="app">
      <h1>My Movie App</h1>
      <Filter onTitleChange={setTitleFilter} onRatingChange={setRatingFilter} />
      <AddMovie onAddMovie={handleAddMovie} />
      <MovieList movies={filteredMovies} />
    </div>
  );
};

export default App;
