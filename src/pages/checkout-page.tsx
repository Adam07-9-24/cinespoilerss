import { CreditCard } from "lucide-react";
import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

import PageContainer from "@/components/layout/page-container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { getTmdbImageUrl } from "@/lib/tmdb";
import { usePurchaseStore } from "@/stores/purchase-store";

interface PaymentForm {
  fullName: string;
  email: string;
  cardNumber: string;
  expirationDate: string;
  cvv: string;
}

const initialForm: PaymentForm = {
  fullName: "",
  email: "",
  cardNumber: "",
  expirationDate: "",
  cvv: "",
};

export function CheckoutPage() {
  const navigate = useNavigate();
  const currentMovie = usePurchaseStore((state) => state.currentMovie);
  const confirmPurchase = usePurchaseStore((state) => state.confirmPurchase);
  const [form, setForm] = useState(initialForm);
  const [formError, setFormError] = useState<string | null>(null);

  if (!currentMovie) {
    return (
      <PageContainer>
        <section className="py-16">
          <Card className="mx-auto max-w-xl">
            <CardHeader>
              <CardTitle>No hay pelicula seleccionada</CardTitle>
            </CardHeader>

            <CardContent>
              <p className="mb-6 text-muted-foreground">
                Selecciona una pelicula antes de iniciar el checkout.
              </p>

              <Button asChild>
                <Link to="/movies">
                  Volver a peliculas
                </Link>
              </Button>
            </CardContent>
          </Card>
        </section>
      </PageContainer>
    );
  }

  const posterUrl = getTmdbImageUrl(currentMovie.poster_path);
  const rating = currentMovie.vote_average
    ? currentMovie.vote_average.toFixed(1)
    : "N/A";

  function updateField(field: keyof PaymentForm, value: string) {
    setForm((currentForm) => ({
      ...currentForm,
      [field]: value,
    }));
  }

  function validateForm() {
    const cardDigits = form.cardNumber.replace(/\D/g, "");
    const cvvDigits = form.cvv.replace(/\D/g, "");

    if (
      !form.fullName.trim()
      || !form.email.trim()
      || !form.cardNumber.trim()
      || !form.expirationDate.trim()
      || !form.cvv.trim()
    ) {
      return "Todos los campos son obligatorios.";
    }

    if (!form.email.includes("@")) {
      return "Ingresa un correo electronico valido.";
    }

    if (cardDigits.length < 12) {
      return "La tarjeta ficticia debe tener minimo 12 numeros.";
    }

    if (cvvDigits.length !== 3) {
      return "El CVV debe tener 3 numeros.";
    }

    return null;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!currentMovie) {
      return;
    }

    const validationError = validateForm();

    if (validationError) {
      setFormError(validationError);
      return;
    }

    setFormError(null);
    confirmPurchase(currentMovie);
    navigate("/payment-success");
  }

  return (
    <PageContainer>
      <section className="py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold tracking-tight">
            Checkout
          </h1>

          <p className="mt-3 text-muted-foreground">
            Completa el formulario para simular la compra de tu pelicula.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[360px_1fr]">
          <Card className="overflow-hidden">
            {posterUrl ? (
              <img
                src={posterUrl}
                alt={currentMovie.title}
                className="aspect-2/3 w-full object-cover"
              />
            ) : (
              <div className="flex aspect-2/3 w-full items-center justify-center bg-muted px-6 text-center text-sm text-muted-foreground">
                Poster no disponible
              </div>
            )}

            <CardHeader>
              <CardTitle>{currentMovie.title}</CardTitle>
            </CardHeader>

            <CardContent>
              <div className="mb-5 flex flex-wrap gap-2">
                <Badge variant="secondary">
                  {currentMovie.release_date || "Sin fecha"}
                </Badge>

                <Badge variant="outline">
                  {rating}/10
                </Badge>
              </div>

              <div className="rounded-lg border bg-muted/30 p-4">
                <p className="text-sm text-muted-foreground">
                  Precio simulado
                </p>

                <p className="mt-1 text-3xl font-bold">
                  S/ 12.90
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Pago simulado
              </CardTitle>
            </CardHeader>

            <CardContent>
              <form
                onSubmit={handleSubmit}
                className="grid gap-5"
              >
                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Nombre completo
                  </label>
                  <Input
                    value={form.fullName}
                    onChange={(event) => updateField("fullName", event.target.value)}
                    placeholder="Nombre y apellido"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Correo electronico
                  </label>
                  <Input
                    value={form.email}
                    onChange={(event) => updateField("email", event.target.value)}
                    placeholder="correo@ejemplo.com"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Numero de tarjeta ficticia
                  </label>
                  <Input
                    value={form.cardNumber}
                    onChange={(event) => updateField("cardNumber", event.target.value)}
                    placeholder="4242 4242 4242"
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Fecha de vencimiento
                    </label>
                    <Input
                      value={form.expirationDate}
                      onChange={(event) => updateField("expirationDate", event.target.value)}
                      placeholder="12/30"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      CVV
                    </label>
                    <Input
                      value={form.cvv}
                      onChange={(event) => updateField("cvv", event.target.value)}
                      placeholder="123"
                    />
                  </div>
                </div>

                {formError && (
                  <p className="text-sm text-destructive">
                    {formError}
                  </p>
                )}

                <Button
                  type="submit"
                  className="w-fit"
                >
                  Confirmar pago simulado
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    </PageContainer>
  );
}
