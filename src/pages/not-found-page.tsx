import { Link } from "react-router-dom";

import PageContainer from "@/components/layout/page-container";
import { Button } from "@/components/ui/button";

export function NotFoundPage() {
  return (
    <PageContainer>
      <section className="flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
        <p className="text-sm font-medium text-blue-600">
          Error 404
        </p>

        <h1 className="mt-3 text-4xl font-bold tracking-tight">
          Pagina no encontrada
        </h1>

        <p className="mt-4 max-w-md text-muted-foreground">
          La ruta que intentas abrir no existe o fue movida.
        </p>

        <Button
          asChild
          className="mt-8"
        >
          <Link to="/">
            Volver al inicio
          </Link>
        </Button>
      </section>
    </PageContainer>
  );
}
