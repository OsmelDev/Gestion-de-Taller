import { Badge } from "@/components/ui/badge"

export const useHelper = ()=>{

    const getStockBadge = (stock: number) => {
        if (stock === 0) return <Badge variant="destructive">Sin stock</Badge>
        if (stock < 10)
          return (
            <Badge variant="outline" className="border-yellow-500 text-yellow-600">
              Stock bajo ({stock})
            </Badge>
          )
        return (
          <Badge variant="outline" className="border-green-500 text-green-600">
            En stock ({stock})
          </Badge>
        )
      }

const statusColors = {
  pendiente: " text-orange-400 border-orange-500/50",
  suspend: "text-red-500 border-red-500/50",
  completed: " text-green-700 border-green-500/50",
}

const statusLabels = {
  pendiente: "Pendiente",
  suspend: "Suspendido",
  completed: "Completed",
};

      return {getStockBadge, statusColors,
statusLabels}
}