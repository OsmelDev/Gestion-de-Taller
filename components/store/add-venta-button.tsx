"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { AddVentaDialog } from "./add-venta-dialog"
import { cn } from "@/lib/utils"
import { Product } from "@/types/products-response-types"

interface AddWorkLogButtonProps {
  products: Product[]
  className?: string
}

export function AddVentaButton({ products, className }: AddWorkLogButtonProps) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)} className={cn(className)}>
        <Plus className="mr-2 h-4 w-4" />
        Registrar Venta
      </Button>
      <AddVentaDialog open={open} onOpenChange={setOpen} products={products} />
    </>
  )
}
