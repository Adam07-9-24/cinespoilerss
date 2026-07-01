import { CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

import PageContainer from "@/components/layout/page-container";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { usePurchaseStore } from "@/stores/purchase-store";

export function PaymentSuccessPage() {
  const lastPurchasedMovie = usePurchaseStore(
    (state) => state.lastPurchasedMovie
  );

  return (
    <PageContainer>
      <section className="py-16">
        <Card className="mx-auto max-w-2xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-3xl">
              <CheckCircle2 className="h-8 w-8 text-green-600" />
              Compra exitosa
            </CardTitle>
          </CardHeader>

          <CardContent>
            <p className="text-muted-foreground">
              {lastPurchasedMovie
                ? `Tu compra de "${lastPurchasedMovie.title}" fue registrada correctamente.`
                : "Tu compra fue registrada correctamente."}
            </p>

            <p className="mt-3 text-sm text-muted-foreground">
              Este pago fue 100% simulado. No se realizo ningun cobro real.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild>
                <Link to="/purchased-movies">
                  Ver mis compras
                </Link>
              </Button>

              <Button
                asChild
                variant="outline"
              >
                <Link to="/movies">
                  Seguir explorando
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </PageContainer>
  );
}
