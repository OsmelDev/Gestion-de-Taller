'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useAdmin } from "@/hooks/useAdmin"
import { useAnalitycsStore } from "@/store/analitycs.store"
import { Package, Users, Wrench, Clock } from "lucide-react"
import { useEffect } from "react"

export default function ReportsPage() {
  const {analitycs}=useAnalitycsStore()
  const{fetchAnalitycs}=useAdmin()

  useEffect(()=>{
    fetchAnalitycs()
  },[])

const totalProducts = analitycs?.products.length
const totalUsers= analitycs?.users.length
const totalWorkLogs = analitycs?.worklogs.length
const lowStock = analitycs && analitycs.products.filter(prod => prod.stock < 10)
  
const totalHours = () => {
    if(analitycs){
    const total = analitycs.worklogs.reduce((sum, log) => sum + log.time!, 0);
    const hoursTotal = total / 60;

    if (hoursTotal < 1) return `${hoursTotal.toFixed(1)}m`;

    if (hoursTotal.toLocaleString().includes(",")) {
      const formatedHours = `${hoursTotal
        .toFixed(2)
        .toLocaleString()
        .replace(".", "h ")}m`;
      return formatedHours;
    }
    return `${hoursTotal.toFixed(1)}h`;
  }
  return "0m"
  };

  // const supabase = await getSupabaseServerClient()

  // // Get all statistics
  // const [
  //   { count: totalProducts },
  //   { count: totalUsers },
  //   { count: totalWorkLogs },
  //   { data: lowStockProducts },
  //   { data: topTechnicians },
  //   { data: recentLogs },
  // ] = await Promise.all([
  //   supabase.from("products").select("*", { count: "exact", head: true }),
  //   supabase.from("users").select("*", { count: "exact", head: true }),
  //   supabase.from("work_logs").select("*", { count: "exact", head: true }),
  //   supabase.from("products").select("*").lt("stock", 10).order("stock", { ascending: true }),
  //   supabase
  //     .from("work_logs")
  //     .select("user_id, users(name), hours_spent")
  //     .order("created_at", { ascending: false })
  //     .limit(100),
  //   supabase
  //     .from("work_logs")
  //     .select("*, users(name), products(name)")
  //     .order("created_at", { ascending: false })
  //     .limit(10),
  // ])

  // // Calculate technician stats
  // const technicianStats = topTechnicians?.reduce(
  //   (acc, log) => {
  //     const userId = log.user_id
  //     const userName = log.users?.name || "Desconocido"
  //     if (!acc[userId]) {
  //       acc[userId] = { name: userName, totalHours: 0, totalJobs: 0 }
  //     }
  //     acc[userId].totalHours += log.hours_spent
  //     acc[userId].totalJobs += 1
  //     return acc
  //   },
  //   {} as Record<string, { name: string; totalHours: number; totalJobs: number }>,
  // )

  // const topTechList = Object.values(technicianStats || {})
  //   .sort((a, b) => b.totalHours - a.totalHours)
  //   .slice(0, 5)

  // const totalHours = topTechnicians?.reduce((sum, log) => sum + log.hours_spent, 0) || 0

const topTechList = [{
  name:"lala",
totalJobs: 10,
totalHours: 50
}, {
  name:"lals",
totalJobs: 12,
totalHours: 55
}]
const recentLogs = [{
  id:'1',
users:{name:"Osmel Prades"},
products:{name:"Logitech"},
description:'asdasdas',
hours_spent:5
}]
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Reportes y Estadísticas</h1>
        <p className="text-muted-foreground">Vista general del negocio</p>
      </div>

      {/* Main Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Productos</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{totalProducts || 0}</div>
            <p className="text-xs text-muted-foreground">{lowStock?.length || 0} con stock bajo</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Usuarios</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{totalUsers || 0}</div>
            <p className="text-xs text-muted-foreground">Técnicos y administradores</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Trabajos Totales</CardTitle>
            <Wrench className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{totalWorkLogs || 0}</div>
            <p className="text-xs text-muted-foreground">Reparaciones completadas</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Horas Totales</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{totalHours()}</div>
            <p className="text-xs text-muted-foreground">Tiempo de trabajo</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Low Stock Products */}
        <Card>
          <CardHeader>
            <CardTitle>Productos con Stock Bajo</CardTitle>
          </CardHeader>
          <CardContent>
            {lowStock && lowStock.length > 0 ? (
              <div className="space-y-3">
                {lowStock.slice(0, 5).map((product) => (
                  <div
                    key={product._id}
                    className="flex items-center justify-between border-b border-border pb-3 last:border-0"
                  >
                    <div>
                      <p className="font-medium text-foreground">{product.name}</p>
                      <p className="text-sm text-muted-foreground">{product.brand}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-destructive">{product.stock}</p>
                      <p className="text-xs text-muted-foreground">unidades</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No hay productos con stock bajo</p>
            )}
          </CardContent>
        </Card>

        {/* Top Technicians */}
        <Card>
          <CardHeader>
            <CardTitle>Técnicos Más Productivos</CardTitle>
          </CardHeader>
          <CardContent>
            {topTechList.length > 0 ? (
              <div className="space-y-3">
                {topTechList.map((tech, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between border-b border-border pb-3 last:border-0"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                        <span className="text-sm font-semibold text-primary">{tech.name.charAt(0).toUpperCase()}</span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{tech.name}</p>
                        <p className="text-sm text-muted-foreground">{tech.totalJobs} trabajos</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-foreground">{tech.totalHours.toFixed(1)}h</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No hay datos disponibles</p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Actividad Reciente</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Técnico</TableHead>
                <TableHead>Producto</TableHead>
                <TableHead>Descripción</TableHead>
                <TableHead>Horas</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentLogs && recentLogs.length > 0 ? (
                recentLogs.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell className="font-medium">{log.users?.name || "N/A"}</TableCell>
                    <TableCell>{log.products?.name || "N/A"}</TableCell>
                    <TableCell className="max-w-xs truncate">{log.description}</TableCell>
                    <TableCell>{log.hours_spent}h</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} className="text-center text-muted-foreground">
                    No hay actividad reciente
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
