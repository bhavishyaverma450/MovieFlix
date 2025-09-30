export interface Movie{
    id: number;
    title: string;
    adult: boolean;
    backdrop_path: string;
    genre_ids: number[];
    original_language: string;
    original_title: string;
    overview: string;
    popularity: number;
    poster_path: string;
    release_date: string;
    video: boolean;
    vote_average:number;
    vote_count: number;
}

export interface CastMember {
    id:number;
    name: string;
    character: string;
    profile_path: string | null;
}

export interface MovieCredits {
    id: number;
    cast: CastMember[];
    crew: any[];
}

export interface MovieDetails {
    adult: boolean;
    backdrop_path: string;
    budget: number;
    revenue: number;
    translations: string[];
    cast: string[];
    production_companies: string[];
    genre_ids: number[];
    id: number;
    original_language: string;
    original_title: string;
    overview: string;
    popularity: number;
    poster_path: string;
    release_date: string;
    runtime?: string;
    title: string;
    video: boolean;
    vote_average:number;
    vote_count: number;
}

export interface TrendingMovie {
    searchTerm: string;
    movie_id: number;
    title: string;
    count: number;
    poster_url: string;
}

