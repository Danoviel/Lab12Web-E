import type { Metadata } from "next";
import Link from "next/link";
import { LayoutDashboard } from "lucide-react";
import { CourseCard } from "@/components/CourseCard";
import { ActionButton } from "@/components/ActionButton";
import { getCourses } from "@/lib/courses";

export const metadata: Metadata = {
  title: "Cursos | TechSolutions",
  description: "Catálogo de cursos tecnológicos de TechSolutions.",
};

export default function CoursesPage() {
  const courses = getCourses();

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Catálogo de Cursos
          </h1>
          <p className="mt-1 text-muted-foreground">
            Explora nuestros {courses.length} cursos tecnológicos disponibles.
          </p>
        </div>
        <Link href="/dashboard">
          <ActionButton variant="secondary">
            <LayoutDashboard className="size-4" aria-hidden />
            Ir al Dashboard
          </ActionButton>
        </Link>
      </header>

      {/* Grid responsive: 1 col en móvil, 2 en tablet, 3 en desktop */}
      <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </section>
    </main>
  );
}
