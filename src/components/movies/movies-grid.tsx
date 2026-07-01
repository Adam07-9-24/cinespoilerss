import type { Movie } from "@/types/movie";

import MovieCard from "./movie-card";

interface Props {
  movies: Movie[];
  title?: string;
  description?: string;
}

const MoviesGrid = ({
  movies,
  title = "Featured Movies",
  description = "Most popular releases right now.",
}: Props) => {
  return (
    <section className="py-4">
      <header className="mb-8">
        <h2 className="text-3xl font-bold">
          {title}
        </h2>

        <p className="mt-2 text-muted-foreground">
          {description}
        </p>
      </header>

      <div
        className="
          grid
          gap-6
          md:grid-cols-2
          lg:grid-cols-3
        "
      >
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
          />
        ))}
      </div>
    </section>
  );
};

export default MoviesGrid;
