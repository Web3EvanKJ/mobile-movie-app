import axios from "axios";
export const TMDB_CONFIG = {
  BASE_URL: "https://api.themoviedb.org/3",
  API_KEY: process.env.EXPO_PUBLIC_MOVIE_API_KEY,
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${process.env.EXPO_PUBLIC_MOVIE_API_KEY}`,
  },
};

export const fetchMovies = async ({ query }: { query: string }) => {
  try {
    const endpoint = query
      ? `${TMDB_CONFIG.BASE_URL}/search/movie?query=${encodeURIComponent(
          query
        )}`
      : `${TMDB_CONFIG.BASE_URL}/discover/movie?sort_by=popularity.desc`;

    const response = await axios.get(endpoint, {
      headers: TMDB_CONFIG.headers,
    });

    return response.data.results;
  } catch (err: any) {
    console.error(
      "TMDB fetch error:",
      err.response?.status,
      err.response?.data
    );
    throw new Error("Failed to fetch movies");
  }
};

// const options = {
//   method: 'GET',
//   url: 'https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc',
//   headers: {
//     accept: 'application/json',
//     Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmM2M0YjVlZjk3M2E0MzUyNmMxOGJjMjQ5Yzk4ZTM3NiIsIm5iZiI6MTc1Njk5MjE3MC4zODIwMDAyLCJzdWIiOiI2OGI5OTJhYTM0NGI4ZmVlMGQ5OGFkNGEiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.81z8PCVm5uHxxAAD9DHmdcnCsM1GM-HnEbiVKuoZNXQ'
//   }
// };

// axios
//   .request(options)
//   .then(res => console.log(res.data))
//   .catch(err => console.error(err));

export const fetchMovieDetails = async (
  movieId: string
): Promise<MovieDetails> => {
  try {
    const response = await axios.get(
      `${TMDB_CONFIG.BASE_URL}/movie/${movieId}?api_key=${TMDB_CONFIG.API_KEY}`,
      {
        headers: TMDB_CONFIG.headers,
      }
    );

    return response.data;
  } catch (err: any) {
    console.error(
      "TMDB fetch error:",
      err.response?.status,
      err.response?.data
    );
    throw new Error("Failed to fetch movie details");
  }
};
