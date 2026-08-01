import { useState } from "react";
function App() {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const searchMovie = () => {
    setError(null);
    if (search.trim() === "") {
      setMovies([]);
      setError("Please enter movie name");
      return;
    }
    fetch(`https://www.omdbapi.com/?apikey=ce1d37c8&s=${search}`)
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        if (data.Response === "True") {
          setMovies(data.Search);
          setError(null);
        } else {
          setMovies([]);
          setError("No Movie Found!");
        }
      });
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-900 to-gray-900 py-10">
      <h1 className="text-5xl font-bold text-center text-white mb-10">
        🎬 Movie Search App
      </h1>
      <div className="flex justify-center gap-4 mb-10">
        <input
          type="text"
          placeholder="Search Movie..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setError(null); }}
          className="w-96 px-5 py-3 rounded-lg outline-none text-lg shadow-lg bg-gray-800 text-white placeholder-gray-400 border border-gray-700 focus:border-red-500"
        />
        <button
          onClick={searchMovie}
          className="bg-red-600 hover:bg-red-800 px-7 py-3 rounded-lg text-white font-semibold transition"
        > Search </button>
      </div>
      {error && (
        <div className="flex justify-center mb-8">
          <div className="bg-red-900/40 border border-red-500 px-8 py-5 rounded-xl">
            <h2 className="text-red-400 text-2xl font-bold">
              {error}
            </h2>
          </div>
        </div>
      )}
      <div className="w-[90%] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {movies.map((movie) => (
          <div
            key={movie.imdbID}
            className="bg-white rounded-2xl overflow-hidden shadow-xl hover:scale-105 hover:shadow-2xl duration-300"
          >
            <img
              src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Image"}
              alt={movie.Title}
              className="w-full h-[380px] object-cover"
            />
            <div className="p-5">
              <h2 className="text-xl font-bold mb-3">
                {movie.Title}
              </h2>
              <p className="text-gray-600 mb-2">
                <span className="font-semibold">Year:</span> {movie.Year}
              </p>
              <p className="text-gray-600">
                <span className="font-semibold">Type:</span> {movie.Type}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export default App;