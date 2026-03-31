"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { UserPlus } from "lucide-react"
import { AddUserDialog } from "./add-user-dialog"
import { cn } from "@/lib/utils"

export function AddUserButton({ className }: { className?: string }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)} className={cn(className)}>
        <UserPlus className="mr-2 h-4 w-4" />
        Agregar Usuario
      </Button>
      <AddUserDialog open={open} onOpenChange={setOpen} />
    </>
  )
}
