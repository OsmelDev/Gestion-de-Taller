"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { AddWorkLogDialog } from "./add-work-log-dialog"
import { cn } from "@/lib/utils"
import { Product } from "@/types/products-response-types"

interface AddWorkLogButtonProps {
  products: Product[]
  className?: string
}

export function AddWorkLogButton({ products, className }: AddWorkLogButtonProps) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)} className={cn(className)}>
        <Plus className="mr-2 h-4 w-4" />
        Registrar Trabajo
      </Button>
      <AddWorkLogDialog open={open} onOpenChange={setOpen} products={products} />
    </>
  )
}
