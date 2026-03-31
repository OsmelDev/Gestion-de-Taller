import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { LucideIcon } from "lucide-react"

interface StatsCardProps {
  title: string
  value: string | number
  icon: LucideIcon
  description?: string
}

export function StatsCard({ title, value, icon: Icon, description }: StatsCardProps) {
  
  const formatProdctivity = (title:string)=>{
    if(title === "Productividad") { 
      if (Number(value) < 50){
        return "text-red-500"
      }
     return "text-green-600"
    }
    
  }

  return (
    <Card className="flex flex-col justify-between">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-md font-semibold text-black">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        
        <p className="text-xs text-muted-foreground">{description}</p>
        <div className={`text-2xl font-bold text-foreground ${formatProdctivity(title)}`}>{title === "Productividad" ? Number(value).toPrecision(2) : value}{title === "Productividad" && "%"}</div>
      </CardContent>
    </Card>
  )
}
