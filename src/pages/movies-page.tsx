import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";

import PageContainer from "@/components/layout/page-container";
import MoviesGrid from "@/components/movies/movies-grid";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  getPopularMovies,
  searchMovies,
} from "@/services/tmdb-service";
import type { Movie } from "@/types/movie";

export function MoviesPage() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [query, setQuery] = useState("");
  const [activeQuery, setActiveQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadMovies() {
      try {
        setIsLoading(true);
        setError(null);

        const data = activeQuery
          ? await searchMovies(activeQuery)
          : await getPopularMovies();

        if (isMounted) {
          setMovies(data.results);
        }
      } catch {
        if (isMounted) {
          setError("No se pudieron cargar las películas.");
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
  }, [activeQuery]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setActiveQuery(query.trim());
  }

  function handleClearSearch() {
    setQuery("");
    setActiveQuery("");
  }

  return (
    <PageContainer>
      <section className="py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold tracking-tight">
            Películas
          </h1>

          <p className="mt-3 max-w-2xl text-muted-foreground">
            Explora películas populares y busca títulos reales desde TMDB.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mb-10 flex max-w-2xl gap-2"
        >
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar película"
            aria-label="Buscar película"
          />

          <Button type="submit">
            <Search />
            Buscar
          </Button>

          {activeQuery && (
            <Button
              type="button"
              variant="outline"
              onClick={handleClearSearch}
            >
              Limpiar
            </Button>
          )}
        </form>

        {isLoading && (
          <p className="py-12 text-muted-foreground">
            Cargando películas...
          </p>
        )}

        {error && (
          <p className="py-12 text-destructive">
            {error}
          </p>
        )}

        {!isLoading && !error && movies.length === 0 && (
          <p className="py-12 text-muted-foreground">
            No se encontraron películas.
          </p>
        )}

        {!isLoading && !error && movies.length > 0 && (
          <MoviesGrid
            movies={movies}
            title={activeQuery ? `Resultados para "${activeQuery}"` : "Películas populares"}
            description={activeQuery ? "Resultados encontrados en TMDB." : "Títulos populares cargados desde TMDB."}
          />
        )}
      </section>
    </PageContainer>
  );
}
