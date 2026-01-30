export interface Movie {
  id: string;
  title: string;
  year: number;
  duration: string;
  rating: number;
  ratingCount?: number;
  ageRating?: string;
  genre: string[];
  description: string;
  posterUrl: string;
  bannerUrl?: string;
  featured?: boolean;
  creator?: {
    name: string;
    iconUrl?: string;
  };
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  loading: boolean;
  error: string | null;
}

export interface LinkTVState {
  step: "initial" | "waiting" | "success" | "error";
  code: string;
  message?: string;
}
