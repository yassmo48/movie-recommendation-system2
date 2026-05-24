import React from "react";

function SearchBar({ search, setSearch, searchMovies }) {

return (

<div className="search-box">

<input

type="text"

placeholder="Search movie..."

value={search}

onChange={(e) => setSearch(e.target.value)}

/>

<button onClick={searchMovies}>Search</button>

</div>

);

}

export default SearchBar;