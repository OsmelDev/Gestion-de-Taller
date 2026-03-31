"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { AddProductDialog } from "./add-product-dialog"
import { cn } from "@/lib/utils"

export function AddProductButton({ className }: { className?: string }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)} className={cn(className)}>
        <Plus className="mr-2 h-4 w-4" />
        Agregar Producto
      </Button>
      <AddProductDialog open={open} onOpenChange={setOpen} />
    </>
  )
}
