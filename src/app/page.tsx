import Link from "next/link";
import { BookOpen, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-20 text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
        TechSolutions
      </p>
      <h1 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
        Sistema de Gestión de Cursos Tecnológicos
      </h1>
      <p className="mt-4 max-w-xl text-muted-foreground">
        Catálogo de cursos con componentes reutilizables, diseño responsive y
        API Routes en Next.js.
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/courses">
          <Button size="lg" className="w-full sm:w-auto">
            <BookOpen className="size-4" aria-hidden />
            Ver Cursos
          </Button>
        </Link>
        <Link href="/dashboard">
          <Button size="lg" variant="outline" className="w-full sm:w-auto">
            <LayoutDashboard className="size-4" aria-hidden />
            Dashboard
          </Button>
        </Link>
      </div>
    </main>
  );
}
