import { Link } from "react-router-dom";

import type { Movie } from "@/types/movie";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getTmdbImageUrl } from "@/lib/tmdb";

interface Props {
  movie: Movie;
}

const MovieCard = ({ movie }: Props) => {
  const posterUrl = getTmdbImageUrl(movie.poster_path);
  const releaseYear = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : "Sin fecha";
  const rating = movie.vote_average
    ? movie.vote_average.toFixed(1)
    : "N/A";

  return (
    <article>
      <Card className="overflow-hidden">
        {posterUrl ? (
          <img
            src={posterUrl}
            alt={movie.title}
            className="aspect-2/3 w-full object-cover"
          />
        ) : (
          <div className="flex aspect-2/3 w-full items-center justify-center bg-muted px-6 text-center text-sm text-muted-foreground">
            Poster no disponible
          </div>
        )}

        <CardHeader>
          <CardTitle className="line-clamp-2">
            {movie.title}
          </CardTitle>
        </CardHeader>

        <CardContent>
          <div className="mb-4 flex items-center gap-2">
            <Badge variant="secondary">
              {releaseYear}
            </Badge>

            <Badge variant="outline">
              {rating}/10
            </Badge>
          </div>

          <Link
            to={`/movies/${movie.id}`}
            className="
              text-sm
              font-medium
              text-blue-600
              hover:underline
            "
          >
            View details
          </Link>
        </CardContent>
      </Card>
    </article>
  );
};

export default MovieCard;
