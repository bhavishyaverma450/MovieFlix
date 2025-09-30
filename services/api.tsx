import { MovieDetails } from '@/interfaces/interfaces'
import axios from 'axios'

export const TMDB_CONFIG = {
  BASE_URL: 'https://api.themoviedb.org/3',
  API_KEY: 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI5MWFjZmZkODg5OTE1Njk0NmIzNDI1OWNjZmM3NTgzMSIsIm5iZiI6MTc1NDQ5NDMzMy4zNjIsInN1YiI6IjY4OTM3NTdkZmUxMTBiNGU0NmRiZmNiNiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.uy85hTVTk4JQCTE-oexvYhI5shM2yWMNU9p6zscKHSk'
};

export const fetchPopularMovies = async ({ query }: { query: string }) => {
  console.log('TMDB API KEY: ', TMDB_CONFIG.API_KEY);

  const endpoint = query
    ? `${TMDB_CONFIG.BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
    : `${TMDB_CONFIG.BASE_URL}/discover/movie?sort_by=popularity.desc`;

  const response = await fetch(endpoint, {
    headers: {
      Authorization: `Bearer ${TMDB_CONFIG.API_KEY}`,
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch movies: ${response.statusText}`);
  }

  const data = await response.json();
  return data.results;
};

export const fetchMovieDetails = async (movieId: string): Promise<MovieDetails> => {
  try {
    const endpoint = `${TMDB_CONFIG.BASE_URL}/movie/${movieId}`;

    const response = await fetch(endpoint, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${TMDB_CONFIG.API_KEY}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) throw new Error('Failed to fetch movieDetails');

    const data = await response.json();

    return data;

  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const fetchMovieCredits = async (id: string) => {
  try {
    const endpoint = `${TMDB_CONFIG.BASE_URL}/movie/${id}/credits`;

    const response = await fetch(endpoint, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${TMDB_CONFIG.API_KEY}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch movie credits: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return data;

  } catch (error) {
    console.error('Error fetching movie credits:', error);
    return null;
  }
};
