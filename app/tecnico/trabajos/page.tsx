'use client'

import { WorkLogsTable } from "@/components/tecnico/work-logs-table"
import { AddWorkLogButton } from "@/components/tecnico/add-work-log-button"
import { ClipboardList } from "lucide-react"
import { useProductStore } from "@/store/product.store"
import { useWorkLogsStore } from "@/store/worklogs.store"
import { useEffect } from "react"
import { useWorkLogs } from "@/hooks/useWorkLogs"

export default  function WorkLogsPage() {
  const {products}=useProductStore()
  const {worklogs}=useWorkLogsStore()
  const {worklogs:fetchWorklogs}=useWorkLogs()
  
  useEffect(()=>{
    fetchWorklogs()
  },[])
 
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Trabajos realizados</h1>
          <p className="text-muted-foreground">Consulta los trabajos realizados</p>
        </div>
        {/* <AddWorkLogButton products={products || []} /> */}
      </div>

      {worklogs && worklogs.length > 0 ? (
        <WorkLogsTable workLogs={worklogs} />
      ) : (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border p-12">
          <ClipboardList className="h-12 w-12 text-muted-foreground" />
          <h3 className="mt-4 text-lg font-semibold text-foreground">No hay trabajos registrados</h3>
          <p className="mt-2 text-sm text-muted-foreground">Comienza registrando tu primer trabajo</p>
          <AddWorkLogButton products={products || []} className="mt-4" />
        </div>
      )}
    </div>
  )
}
