import { Clock, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import PageContainer from "@/components/layout/page-container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getTmdbImageUrl } from "@/lib/tmdb";
import { getMovieById } from "@/services/tmdb-service";
import { usePurchaseStore } from "@/stores/purchase-store";
import type { MovieDetails } from "@/types/movie";

export function MovieDetailPage() {
  const { movieId } = useParams();
  const navigate = useNavigate();
  const startCheckout = usePurchaseStore((state) => state.startCheckout);
  const isPurchased = usePurchaseStore((state) => state.isPurchased);
  const [movie, setMovie] = useState<MovieDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadMovie() {
      if (!movieId) {
        setError("No se encontró el identificador de la película.");
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        setError(null);

        const data = await getMovieById(movieId);

        if (isMounted) {
          setMovie(data);
        }
      } catch {
        if (isMounted) {
          setError("No se pudo cargar el detalle de la película.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadMovie();

    return () => {
      isMounted = false;
    };
  }, [movieId]);

  const posterUrl = getTmdbImageUrl(movie?.poster_path);
  const backdropUrl = getTmdbImageUrl(movie?.backdrop_path, "w1280");
  const releaseDate = movie?.release_date || "Sin fecha";
  const rating = movie?.vote_average
    ? movie.vote_average.toFixed(1)
    : "N/A";
  const movieIsPurchased = movie ? isPurchased(movie.id) : false;

  function handleStartCheckout() {
    if (!movie || movieIsPurchased) {
      return;
    }

    startCheckout(movie);
    navigate("/checkout");
  }

  return (
    <PageContainer>
      <section className="py-12">
        <Button
          asChild
          variant="outline"
          className="mb-8"
        >
          <Link to="/movies">
            Volver a películas
          </Link>
        </Button>

        {isLoading && (
          <p className="py-12 text-muted-foreground">
            Cargando detalle...
          </p>
        )}

        {error && (
          <p className="py-12 text-destructive">
            {error}
          </p>
        )}

        {!isLoading && !error && movie && (
          <article>
            {backdropUrl && (
              <img
                src={backdropUrl}
                alt={movie.title}
                className="mb-8 aspect-video w-full rounded-lg object-cover"
              />
            )}

            <div className="grid gap-8 md:grid-cols-[280px_1fr]">
              {posterUrl ? (
                <img
                  src={posterUrl}
                  alt={movie.title}
                  className="aspect-2/3 w-full rounded-lg object-cover"
                />
              ) : (
                <div className="flex aspect-2/3 w-full items-center justify-center rounded-lg bg-muted px-6 text-center text-sm text-muted-foreground">
                  Poster no disponible
                </div>
              )}

              <div>
                <h1 className="text-4xl font-bold tracking-tight">
                  {movie.title}
                </h1>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <Badge variant="secondary">
                    {releaseDate}
                  </Badge>

                  <Badge variant="outline">
                    <Star className="h-3 w-3" />
                    {rating}/10
                  </Badge>

                  {movie.runtime ? (
                    <Badge variant="outline">
                      <Clock className="h-3 w-3" />
                      {movie.runtime} min
                    </Badge>
                  ) : null}
                </div>

                {movie.genres.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {movie.genres.map((genre) => (
                      <Badge
                        key={genre.id}
                        variant="secondary"
                      >
                        {genre.name}
                      </Badge>
                    ))}
                  </div>
                )}

                <p className="mt-6 max-w-3xl text-base leading-7 text-muted-foreground">
                  {movie.overview || "Sin descripción disponible."}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  {movieIsPurchased ? (
                    <>
                      <Badge variant="secondary">
                        Ya comprada
                      </Badge>

                      <Button asChild>
                        <Link to="/purchased-movies">
                          Ver en mis compras
                        </Link>
                      </Button>
                    </>
                  ) : (
                    <Button onClick={handleStartCheckout}>
                      Comprar película
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </article>
        )}
      </section>
    </PageContainer>
  );
}
