"use client";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Wrench, Users, ArmchairIcon, Store } from "lucide-react";

export default function HomePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 p-4">
      <Card className="w-full max-w-3xl flex flex-col gap-12">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <Wrench className="h-16 w-16 text-blue-600" />
          </div>
          <CardTitle className="text-3xl font-bold">
            Taller de Electrónica
          </CardTitle>
          <CardDescription className="text-lg">
            Sistema de Gestión y Control
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <Button
            size="lg"
            variant="outline"
            className="h-32 flex flex-col gap-2 "
            onClick={() => router.push("/dashboard")}
          >
            <Users className="h-8 w-8" />
            <div className="text-center">
              <div className="font-bold text-lg">Panel de Jefe</div>
              <div className="text-sm opacity-90">
                Gestión completa del taller
              </div>
              <div className="text-xs opacity-50">(Solo Administrador)</div>
            </div>
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="h-32 flex flex-col gap-2 bg-transparent"
            onClick={() => router.push("/tecnico")}
          >
            <Wrench className="h-8 w-8" />
            <div className="text-center">
              <div className="font-bold text-lg">Panel de Técnico</div>
              <div className="text-sm opacity-90">
                Búsqueda y registro de trabajos
              </div>
            </div>
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="h-32 flex flex-col gap-2 bg-transparent"
            onClick={() => router.push("/recepcion")}
          >
            <ArmchairIcon className="h-8 w-8" />
            <div className="text-center">
              <div className="font-bold text-lg">Panel de Recepcion</div>
              <div className="text-sm opacity-90">Registro de clientes</div>
            </div>
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="h-32 flex flex-col gap-2 bg-transparent"
            onClick={() => router.push("/store")}
          >
            <Store className="h-8 w-8" />
            <div className="text-center">
              <div className="font-bold text-lg">Panel de Tienda</div>
              <div className="text-sm opacity-90">Registro de ventas</div>
            </div>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
