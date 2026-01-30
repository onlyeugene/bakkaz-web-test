import type { Movie, User } from "../types";

// Mock movies data
export const mockMovies: Movie[] = [
  {
    id: "1",
    title: "Black Adam",
    year: 2025,
    duration: "1h 33m",
    rating: 4.5,
    ratingCount: 223,
    ageRating: "PG",
    creator: {
      name: "Creator Name",
    },
    genre: ["Action", "Sci-Fi", "Thriller"],
    description:
      "Nearly 5,000 years after he was bestowed with the almighty powers of the Egyptian gods—and imprisoned just as quickly—Black Adam is freed from his earthly tomb, ready to unleash his unique form of justice on the modern world.",
    posterUrl:
      "https://image.tmdb.org/t/p/original/pFlaoHTZeyNkG83vxsAJiGzfSsa.jpg",
    bannerUrl:
      "https://image.tmdb.org/t/p/original/bQXAqRx2Fgc46uCVWgoPz5L5Dtr.jpg",
    featured: true,
  },
  {
    id: "2",
    title: "Us",
    year: 2019,
    duration: "1h 56m",
    rating: 4.3,
    genre: ["Horror", "Thriller", "Mystery"],
    description:
      "Husband and wife Gabe and Adelaide Wilson take their kids to their beach house expecting to unplug and unwind with friends. But as night descends, their serenity turns to tension and chaos when some shocking visitors arrive uninvited.",
    posterUrl:
      "https://image.tmdb.org/t/p/original/ux2dU1jQ2ACIMShzB3yP93Udpzc.jpg",
  },
  {
    id: "3",
    title: "Hereditary",
    year: 2018,
    duration: "2h 7m",
    rating: 4.6,
    genre: ["Horror", "Mystery", "Drama"],
    description:
      "When Ellen, the matriarch of the Graham family, passes away, her daughter Annie and her husband Steve and their two children begin to unravel cryptic and increasingly terrifying secrets about their ancestry.",
    posterUrl:
      "https://image.tmdb.org/t/p/original/hjlZSXM86wJrfCv5VKfR5DI2VeU.jpg",
  },
  {
    id: "4",
    title: "The Wait",
    year: 2023,
    duration: "1h 45m",
    rating: 4.2,
    genre: ["Drama", "Thriller"],
    description:
      "A gripping tale of suspense and human resilience in the face of uncertainty.",
    posterUrl:
      "https://image.tmdb.org/t/p/original/dQZUdcCo0SlsLToOO0kbC933Cy1.jpg",
  },
  {
    id: "5",
    title: "Moonlight",
    year: 2016,
    duration: "1h 51m",
    rating: 4.7,
    genre: ["Drama"],
    description:
      "The tender, heartbreaking story of a young man's struggle to find himself, told across three defining chapters in his life as he experiences the ecstasy, pain, and beauty of falling in love, while grappling with his own sexuality.",
    posterUrl:
      "https://image.tmdb.org/t/p/original/qLnfEmPrDjJfPyyddLJPkXmshkp.jpg",
  },
  {
    id: "6",
    title: "Moonlight",
    year: 2016,
    duration: "1h 51m",
    rating: 4.7,
    genre: ["Drama"],
    description:
      "The tender, heartbreaking story of a young man's struggle to find himself, told across three defining chapters in his life.",
    posterUrl:
      "https://image.tmdb.org/t/p/original/qLnfEmPrDjJfPyyddLJPkXmshkp.jpg",
  },
];

export const mockUser: User = {
  id: "1",
  email: "user@logosum.tv",
  name: "John Doe",
};

// Simulated API calls with delays
export const api = {
  login: async (
    email: string,
    password: string,
  ): Promise<{ success: boolean; user?: User; error?: string }> => {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (email === "test@logosum.tv" && password === "password123") {
      return { success: true, user: mockUser };
    }

    return { success: false, error: "Invalid credentials" };
  },

  getMovies: async (): Promise<Movie[]> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return mockMovies;
  },

  getFeaturedMovie: async (): Promise<Movie> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return mockMovies[0];
  },

  linkTV: async (
    code: string,
  ): Promise<{ success: boolean; message?: string }> => {
    await new Promise((resolve) => setTimeout(resolve, 2000));

    if (code === "QER-87T-OOI-87Q-PO") {
      return { success: true, message: "TV Linked Successfully" };
    }

    return { success: false, message: "Unable to Connect" };
  },

  generateTVCode: async (): Promise<string> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return "QER-87T-OOI-87Q-PO";
  },
};
