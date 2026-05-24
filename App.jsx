import React, { useState } from "react";

import "./App.css";

import SearchBar from "./components/SearchBar";

import MovieCard from "./components/MovieCard";

function App() {

const [movies, setMovies] = useState([]);

const [search, setSearch] = useState("");

const API_KEY = "d97b1b5";

const searchMovies = async () => {

const response = await fetch(

`https://www.omdbapi.com/?s=${search}&apikey=${API_KEY}`

);

const data = await response.json();

if (data.Search) {

setMovies(data.Search);

}

};

return (

<div className="app">

<h1>🎬 Movie Recommendation System</h1>

<SearchBar

search={search}

setSearch={setSearch}

searchMovies={searchMovies}

/>

<div className="movie-container">

{movies.map((movie) => (

<MovieCard

key={movie.imdbID}

movie={movie}

/>

))}

</div>

</div>

);

}

export default App;