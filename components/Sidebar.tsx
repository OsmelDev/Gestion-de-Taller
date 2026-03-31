"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { NavigationMenu } from "@/types/navigation-menu-types";

interface SidebarProps {
  userName: string;
  navigation: NavigationMenu[];
  role: string;
  open:boolean
}

export function Sidebar({ userName, navigation, role, open}: SidebarProps) {
  const pathname = usePathname();
  const { signoff } = useAuth();

  const handleLogout = async () => {
    signoff();
  };

  const userRole = (role: string) => {
    if (role === "administracion") return "Administrador";
    if (role === "dependiente") return "Dependiente";
    if (role === "recepcion") return "Recepcionista";
    return "Tecnico";
  };

  return (
    <div className={`flex w-64 flex-col border-r border-border bg-white z-10 fixed duration-400 transition-all md:static h-full ${open ? "max-w-0" : "max-w-64"} overflow-hidden`}>
      <div className="flex h-16 items-center border-b border-border px-6">
        <h1 className="text-xl font-bold text-foreground text-end w-full px-2">
          Taller Electrónica
        </h1>
      </div>

      <nav className="flex-1 space-y-1 p-4">
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-xs font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border p-4">
        <div className="mb-3 px-3">
          <p className="text-sm font-medium text-foreground">{userName}</p>
          <p className="text-xs text-muted-foreground">{userRole(role)}</p>
        </div>
        <Button
          variant="outline"
          className="w-full justify-start gap-2 bg-transparent"
          onClick={handleLogout}
        >
          <LogOut className="h-4 w-4" />
          Cerrar Sesión
        </Button>
      </div>
    </div>
  );
}
