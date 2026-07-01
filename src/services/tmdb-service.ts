import axios from "axios";

import type {
  MovieDetails,
  TMDBMovieResponse,
} from "@/types/movie";

const TMDB_BASE_URL = import.meta.env.VITE_TMDB_BASE_URL;
const TMDB_TOKEN = import.meta.env.VITE_TMDB_TOKEN;

const tmdbClient = axios.create({
  baseURL: TMDB_BASE_URL,
});

function getAuthHeaders() {
  if (!TMDB_BASE_URL || !TMDB_TOKEN) {
    throw new Error("Faltan variables de entorno de TMDB.");
  }

  return {
    Authorization: `Bearer ${TMDB_TOKEN}`,
  };
}

export async function getPopularMovies() {
  const response = await tmdbClient.get<TMDBMovieResponse>("/movie/popular", {
    headers: getAuthHeaders(),
    params: {
      language: "es-ES",
    },
  });

  return response.data;
}

export async function getNowPlayingMovies() {
  const response = await tmdbClient.get<TMDBMovieResponse>("/movie/now_playing", {
    headers: getAuthHeaders(),
    params: {
      language: "es-ES",
    },
  });

  return response.data;
}

export async function getMovieById(movieId: string | number) {
  const response = await tmdbClient.get<MovieDetails>(`/movie/${movieId}`, {
    headers: getAuthHeaders(),
    params: {
      language: "es-ES",
    },
  });

  return response.data;
}

export async function searchMovies(query: string) {
  const response = await tmdbClient.get<TMDBMovieResponse>("/search/movie", {
    headers: getAuthHeaders(),
    params: {
      language: "es-ES",
      query,
    },
  });

  return response.data;
}
