"use client";

import { useEffect, useState } from "react";
import { StatsCard } from "@/components/dashboard/stats-card";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { Package, Users, Wrench, TrendingUp } from "lucide-react";
import { useAdmin } from "@/hooks/useAdmin";
import { useAnalitycsStore } from "@/store/analitycs.store";

export default function DashboardPage() {
  const [recentLogs, setRecentLogs] = useState<any[]>([]);
  const { fetchAnalitycs, loading } = useAdmin();
  const { analitycs } = useAnalitycsStore();

  console.log(analitycs)

  useEffect(() => {
    fetchAnalitycs();
  }, []);

  const formatStats = () => {
    if (analitycs) {
      const total = analitycs.clients.length
      const completed = analitycs.clients.filter(client => client.state === 'completed').length
      const suspend = analitycs.clients.filter(client => client.state === 'suspend').length
      const pendiente = analitycs.clients.filter(client => client.state === 'pendiente').length

      const ventaProm = (completed:number, total:number)=>{
        const promed = (completed / total)*100 || 0
        return promed
      }

      const statsData = [
        {
          title: "Total Productos",
          value: analitycs.products.length,
          icon: Package,
        },
        {
          title: "Usuarios Activos",
          value: analitycs.users.length,
          icon: Users,
          description: "Técnicos y administradores",
        },
        {
          title: "Trabajos Realizados",
          value: analitycs.worklogs.length,
          icon: Wrench,
          description: "Total de reparaciones",
        },
        {
          title: "Ventas Realizadas",
          value: analitycs.ventas.length,
          icon: Wrench,
          description: "Total de ventas",
        },
        
        {
          title: "Clientes Atendidos",
          value:completed ,
          icon: Wrench,
          description: "Total de clientes atendidos por los tecnicos",
        },
        {
          title: "Clientes con servicio suspendidos",
          value:suspend,
          icon: Wrench,
          description: "Total de clientes que cancelaron el servicio",
        }, {
          title: "Clientes pendientes",
          value: pendiente,
          icon: Wrench,
          description: "Total de clientes que quedaron pendientes ",
        },
        {
          title: "Total de Clientes",
          value: total,
          icon: Wrench,
          description: "Total de clientes",
        },
        {
          title: "Productividad",
          value: ventaProm(completed,total),
          icon: TrendingUp,
          description: "Eficiencia del taller",
        },
      ];
      return statsData;
    }
    return [];
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-lg">Cargando estadísticas...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">Resumen general del taller</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {formatStats().map((stat) => (
          <StatsCard key={stat.title} {...stat} />
        ))}
      </div>

      <RecentActivity logs={recentLogs} />
    </div>
  );
}
