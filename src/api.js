import axios from "axios";

const apiKey = process.env.REACT_APP_APIKEY
const baseUrl = "https://api.themoviedb.org/3";

export const getMovieList = async () => {
  try {
    const movie = await axios.get(`${baseUrl}/movie/popular?api_key=${apiKey}`);
    console.log({ movieList: movie.data });
    return movie.data.results; // biar bisa dipakai nanti
  } catch (error) {
    console.error("Error fetching movie list:", error);
  }
};

export const searchMovie = async (q) => {
  try {
    const search = await axios.get(
      `${baseUrl}/search/movie?query=${q}&api_key=${apiKey}`
    );
    return search.data.results;
  } catch (error) {
    console.error("Error searching movie:", error);
  }
}
