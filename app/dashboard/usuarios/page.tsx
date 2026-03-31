'use client'
import { UsersTable } from "@/components/dashboard/users-table"
import { AddUserButton } from "@/components/dashboard/add-user-button"
import { Users } from "lucide-react"
import { useAdmin } from "@/hooks/useAdmin"
import { useEffect } from "react"
import { useAdminStore } from "@/store/admin.store"

export default function UsersPage() {
const{getUsers}=useAdmin()
const {users}=useAdminStore()

useEffect(()=>{
  getUsers()
},[])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Gestión de Usuarios</h1>
          <p className="text-muted-foreground">Administra los usuarios del taller</p>
        </div>
        <AddUserButton />
      </div>

      {users && users.length > 0 ? (
        <UsersTable users={users} />
      ) : (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border p-12">
          <Users className="h-12 w-12 text-muted-foreground" />
          <h3 className="mt-4 text-lg font-semibold text-foreground">No hay usuarios</h3>
          <p className="mt-2 text-sm text-muted-foreground">Comienza agregando tu primer usuario</p>
          <AddUserButton className="mt-4" />
        </div>
      )}
    </div>
  )
}
