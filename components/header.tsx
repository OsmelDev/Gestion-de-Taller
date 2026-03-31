"use client";

import { MessageSquare, SidebarClose, SidebarOpen, Wrench } from "lucide-react";

type Title = "admin" | "tech" | "dependent" | "reception";
interface HeaderProps {
  title: string;
  userName: string;
  handleOpen:React.Dispatch<React.SetStateAction<boolean>>
  open:boolean
}

export function Header({ userName, title, handleOpen, open }: HeaderProps) {
  return (
    <header className="flex h-16 items-center justify-between border-b border-border bg-card px-6">
      <div className="flex items-center">
        <div className="relative mr-2 md:hidden z-50">
          {open ? 
          <SidebarClose size={26} onClick={()=>handleOpen(false)}/> : <SidebarOpen size={26} onClick={()=>handleOpen(true)}/>
          }
        </div>
        <div>
        <h2 className="text-sm md:text-lg font-semibold text-foreground">
          Panel de {title.slice(0, 1).toUpperCase()}
          {title.slice(1, title.length)}
        </h2>
        <p className="text-xs md:text-sm text-muted-foreground">Bienvenido, {userName}</p>
        </div>
      </div>
      <div className="flex gap-4">
        <MessageSquare className="h-5 w-5 text-muted-foreground" />
        <Wrench className="h-5 w-5 text-muted-foreground" />
      </div>
    </header>
  );
}
