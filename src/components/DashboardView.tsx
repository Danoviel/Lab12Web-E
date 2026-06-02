"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity,
  BookOpen,
  CheckCircle2,
  Clock3,
  GraduationCap,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CourseCard } from "@/components/CourseCard";
import { getCourseStats, type Course, type CourseStatus } from "@/lib/courses";

interface ApiResponse {
  count: number;
  data: Course[];
}

const FILTERS: { value: "todos" | CourseStatus; label: string }[] = [
  { value: "todos", label: "Todos" },
  { value: "activo", label: "Activos" },
  { value: "en-progreso", label: "En Progreso" },
  { value: "finalizado", label: "Finalizados" },
];

export function DashboardView() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Consume la API Route GET /api/courses.
    fetch("/api/courses")
      .then((res) => {
        if (!res.ok) throw new Error("No se pudieron cargar los cursos.");
        return res.json() as Promise<ApiResponse>;
      })
      .then((json) => setCourses(json.data))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const stats = useMemo(() => getCourseStats(courses), [courses]);

  const statCards = [
    {
      label: "Total de cursos",
      value: stats.total,
      icon: BookOpen,
      color: "text-blue-600 dark:text-blue-400",
    },
    {
      label: "Cursos activos",
      value: stats.activos,
      icon: Activity,
      color: "text-emerald-600 dark:text-emerald-400",
    },
    {
      label: "En progreso",
      value: stats.enProgreso,
      icon: Clock3,
      color: "text-amber-600 dark:text-amber-400",
    },
    {
      label: "Finalizados",
      value: stats.finalizados,
      icon: CheckCircle2,
      color: "text-slate-600 dark:text-slate-400",
    },
  ];

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <GraduationCap className="size-8 text-primary" aria-hidden />
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
            <p className="text-muted-foreground">
              Resumen de cursos de TechSolutions.
            </p>
          </div>
        </div>
        <Link href="/courses">
          <Button variant="outline">Ver catálogo</Button>
        </Link>
      </header>

      {error && (
        <p className="mb-6 rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {error}
        </p>
      )}

      {/* Tarjetas de estadísticas (shadcn Card) */}
      <section className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map(({ label, value, icon: Icon, color }) => (
          <Card key={label}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {label}
              </CardTitle>
              <Icon className={`size-5 ${color}`} aria-hidden />
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">
                {loading ? "—" : value}
              </p>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* Listado filtrable por estado (shadcn Tabs + Badge) */}
      <Tabs defaultValue="todos">
        <TabsList>
          {FILTERS.map((f) => {
            const count =
              f.value === "todos"
                ? courses.length
                : courses.filter((c) => c.estado === f.value).length;
            return (
              <TabsTrigger key={f.value} value={f.value}>
                {f.label}
                <Badge variant="secondary" className="ml-1.5">
                  {count}
                </Badge>
              </TabsTrigger>
            );
          })}
        </TabsList>

        {FILTERS.map((f) => {
          const list =
            f.value === "todos"
              ? courses
              : courses.filter((c) => c.estado === f.value);

          return (
            <TabsContent key={f.value} value={f.value} className="mt-6">
              {loading ? (
                <p className="text-muted-foreground">Cargando cursos…</p>
              ) : list.length === 0 ? (
                <p className="text-muted-foreground">
                  No hay cursos en esta categoría.
                </p>
              ) : (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {list.map((course) => (
                    <CourseCard key={course.id} course={course} />
                  ))}
                </div>
              )}
            </TabsContent>
          );
        })}
      </Tabs>
    </main>
  );
}
