import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import MovieCard from '../components/MovieCard';
import type { Movie } from '../types';

const mockMovie: Movie = {
  id: '1',
  title: 'Test Movie',
  year: 2024,
  duration: '2h 15m',
  rating: 4.5,
  genre: ['Action', 'Thriller'],
  description: 'A test movie description',
  posterUrl: 'https://example.com/poster.jpg'
};

describe('MovieCard Component', () => {
  it('should render movie title', () => {
    render(<MovieCard movie={mockMovie} />);
    expect(screen.getByText('Test Movie')).toBeInTheDocument();
  });

  it('should render movie year and duration', () => {
    render(<MovieCard movie={mockMovie} />);
    expect(screen.getByText('2024')).toBeInTheDocument();
    expect(screen.getByText('2h 15m')).toBeInTheDocument();
  });

  it('should render movie rating', () => {
    render(<MovieCard movie={mockMovie} />);
    expect(screen.getByText('4.5')).toBeInTheDocument();
  });

  it('should render movie poster with correct src', () => {
    render(<MovieCard movie={mockMovie} />);
    const poster = screen.getByAltText('Test Movie') as HTMLImageElement;
    expect(poster).toBeInTheDocument();
    expect(poster.src).toContain('poster.jpg');
  });

  it('should have hover buttons (Play and Info)', () => {
    render(<MovieCard movie={mockMovie} />);
    expect(screen.getByText('Play')).toBeInTheDocument();
    expect(screen.getByText('Info')).toBeInTheDocument();
  });

  it('should apply lazy loading to poster image', () => {
    render(<MovieCard movie={mockMovie} />);
    const poster = screen.getByAltText('Test Movie') as HTMLImageElement;
    expect(poster).toHaveAttribute('loading', 'lazy');
  });

  it('should render with different ratings correctly', () => {
    const lowRatedMovie = { ...mockMovie, rating: 2.3 };
    const { rerender } = render(<MovieCard movie={lowRatedMovie} />);
    expect(screen.getByText('2.3')).toBeInTheDocument();

    const highRatedMovie = { ...mockMovie, rating: 4.9 };
    rerender(<MovieCard movie={highRatedMovie} />);
    expect(screen.getByText('4.9')).toBeInTheDocument();
  });
});