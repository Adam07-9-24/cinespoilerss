import { useEffect, useState } from "react";

import HeroSection from "@/components/home/hero-section";
import PageContainer from "@/components/layout/page-container";
import MoviesGrid from "@/components/movies/movies-grid";
import { getPopularMovies } from "@/services/tmdb-service";
import type { Movie } from "@/types/movie";

const HomePage = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadMovies() {
      try {
        setIsLoading(true);
        setError(null);

        const data = await getPopularMovies();

        if (isMounted) {
          setMovies(data.results);
        }
      } catch {
        if (isMounted) {
          setError("No se pudieron cargar las películas populares.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadMovies();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <>
      <PageContainer>
        <HeroSection />
      </PageContainer>

      <PageContainer>
        {isLoading && (
          <p className="py-12 text-muted-foreground">
            Cargando películas populares...
          </p>
        )}

        {error && (
          <p className="py-12 text-destructive">
            {error}
          </p>
        )}

        {!isLoading && !error && (
          <MoviesGrid
            movies={movies}
            title="Películas populares"
            description="Títulos populares cargados desde TMDB."
          />
        )}
      </PageContainer>
    </>
  );
};

export default HomePage;
