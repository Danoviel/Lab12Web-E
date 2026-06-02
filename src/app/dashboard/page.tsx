import type { Metadata } from "next";
import { DashboardView } from "@/components/DashboardView";

export const metadata: Metadata = {
  title: "Dashboard | TechSolutions",
  description: "Panel de control con el resumen de cursos de TechSolutions.",
};

export default function DashboardPage() {
  return <DashboardView />;
}
