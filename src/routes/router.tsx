import { createBrowserRouter } from "react-router-dom";

import { MainLayout } from "@/layouts/main-layout";

import { CheckoutPage } from "@/pages/checkout-page";
import HomePage from '@/pages/home-page';
import { MovieDetailPage } from "@/pages/movie-detail-page";
import { MoviesPage } from "@/pages/movies-page";
import { NotFoundPage } from "@/pages/not-found-page";
import { PaymentSuccessPage } from "@/pages/payment-success-page";
import { PurchasedMoviesPage } from "@/pages/purchased-movies-page";

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "/movies",
        element: <MoviesPage />,
      },
      {
        path: "/movies/:movieId",
        element: <MovieDetailPage />,
      },
      {
        path: "/checkout",
        element: <CheckoutPage />,
      },
      {
        path: "/payment-success",
        element: <PaymentSuccessPage />,
      },
      {
        path: "/purchased-movies",
        element: <PurchasedMoviesPage />,
      },
      {
        path: "*",
        element: <NotFoundPage />,
      },
    ],
  },
]);
