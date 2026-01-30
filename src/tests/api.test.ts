import { describe, it, expect, beforeEach } from "vitest";
import { api } from "../hooks/api";

describe("API Utilities", () => {
  describe("login", () => {
    it("should return success for valid credentials", async () => {
      const result = await api.login("test@logosum.tv", "password123");
      expect(result.success).toBe(true);
      expect(result.user).toBeDefined();
      expect(result.user?.email).toBe("user@logosum.tv");
    });

    it("should return error for invalid credentials", async () => {
      const result = await api.login("wrong@example.com", "wrongpass");
      expect(result.success).toBe(false);
      expect(result.error).toBe("Invalid credentials");
      expect(result.user).toBeUndefined();
    });

    it("should return error for empty email", async () => {
      const result = await api.login("", "password123");
      expect(result.success).toBe(false);
    });

    it("should return error for empty password", async () => {
      const result = await api.login("test@logosum.tv", "");
      expect(result.success).toBe(false);
    });
  });

  describe("getMovies", () => {
    it("should return array of movies", async () => {
      const movies = await api.getMovies();
      expect(Array.isArray(movies)).toBe(true);
      expect(movies.length).toBeGreaterThan(0);
    });

    it("should return movies with required properties", async () => {
      const movies = await api.getMovies();
      const movie = movies[0];

      expect(movie).toHaveProperty("id");
      expect(movie).toHaveProperty("title");
      expect(movie).toHaveProperty("year");
      expect(movie).toHaveProperty("duration");
      expect(movie).toHaveProperty("rating");
      expect(movie).toHaveProperty("genre");
      expect(movie).toHaveProperty("description");
      expect(movie).toHaveProperty("posterUrl");
    });

    it("should return movies with valid data types", async () => {
      const movies = await api.getMovies();
      const movie = movies[0];

      expect(typeof movie.id).toBe("string");
      expect(typeof movie.title).toBe("string");
      expect(typeof movie.year).toBe("number");
      expect(typeof movie.duration).toBe("string");
      expect(typeof movie.rating).toBe("number");
      expect(Array.isArray(movie.genre)).toBe(true);
      expect(typeof movie.description).toBe("string");
      expect(typeof movie.posterUrl).toBe("string");
    });
  });

  describe("getFeaturedMovie", () => {
    it("should return a featured movie", async () => {
      const movie = await api.getFeaturedMovie();
      expect(movie).toBeDefined();
      expect(movie.featured).toBe(true);
    });

    it("should return movie with all required properties", async () => {
      const movie = await api.getFeaturedMovie();
      expect(movie.id).toBeDefined();
      expect(movie.title).toBeDefined();
      expect(movie.posterUrl).toBeDefined();
    });
  });

  describe("linkTV", () => {
    it("should return success for valid code", async () => {
      const result = await api.linkTV("QER-87T-OOI-87Q-PO");
      expect(result.success).toBe(true);
      expect(result.message).toBe("TV Linked Successfully");
    });

    it("should return error for invalid code", async () => {
      const result = await api.linkTV("INVALID-CODE");
      expect(result.success).toBe(false);
      expect(result.message).toBe("Unable to Connect");
    });

    it("should handle empty code", async () => {
      const result = await api.linkTV("");
      expect(result.success).toBe(false);
    });
  });

  describe("generateTVCode", () => {
    it("should generate a TV code", async () => {
      const code = await api.generateTVCode();
      expect(typeof code).toBe("string");
      expect(code.length).toBeGreaterThan(0);
    });

    it("should generate consistent code format", async () => {
      const code = await api.generateTVCode();
      expect(code).toMatch(
        /^[A-Z0-9]{3}-[A-Z0-9]{3}-[A-Z0-9]{3}-[A-Z0-9]{3}-[A-Z0-9]{2}$/,
      );
    });
  });
});
