import './App.css';
import { useEffect, useState } from 'react';
import { getMovieList, searchMovie } from "./api";

const App = () => {
const [popularMovies, setPopularMovies] = useState([])

  useEffect(() => {
    getMovieList().then((result) => {
      setPopularMovies(result)
    })
  }, [])

  const PopularMovieList = () => {
    return popularMovies.map((movie, i) => {
      return (

          <div className="Movie-wrapper" key={i}>
            <div className="Movie-title">{movie.title}</div>
            <img className="Movie-image" src={`${process.env.REACT_APP_BASEIMGURL}/${movie.poster_path}`} />
            <div className="Movie-date">relase: {movie.release_date}</div>
            <div className="Movie-rate">{movie.vote_average}</div>
          </div>

      )
    })
  }

  const search = async (q) => {
    const query = await searchMovie(q)
    console.log({ query: query })
  }


  return (
    <div className="App">
      <header className="App-header">
        <h1>MOVIEKUY</h1>
        <input
          placeholder="cari film..."
          className="Movie-search"
          onChange={({ target }) => search(target.value)}
        />
        <div className="Movie-container">

            <PopularMovieList/>

        </div>
      </header>
    </div>
  );
}

export default App;
