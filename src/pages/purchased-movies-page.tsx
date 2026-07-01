import { Link } from "react-router-dom";

import PageContainer from "@/components/layout/page-container";
import MovieCard from "@/components/movies/movie-card";
import { Button } from "@/components/ui/button";
import { usePurchaseStore } from "@/stores/purchase-store";

export function PurchasedMoviesPage() {
  const purchasedMovies = usePurchaseStore((state) => state.purchasedMovies);

  return (
    <PageContainer>
      <section className="py-12">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">
              Mis compras
            </h1>

            <p className="mt-3 text-muted-foreground">
              Peliculas compradas dentro del flujo simulado.
            </p>
          </div>

          <Button asChild>
            <Link to="/movies">
              Ir a peliculas
            </Link>
          </Button>
        </div>

        {purchasedMovies.length === 0 ? (
          <div className="rounded-lg border bg-muted/30 p-8">
            <h2 className="text-xl font-semibold">
              Todavia no tienes peliculas compradas
            </h2>

            <p className="mt-2 text-muted-foreground">
              Explora el catalogo y compra una pelicula con el checkout simulado.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {purchasedMovies.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
              />
            ))}
          </div>
        )}
      </section>
    </PageContainer>
  );
}
