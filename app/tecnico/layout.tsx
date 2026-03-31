"use client";

import type React from "react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth.store";
import { useAuth } from "@/hooks/useAuth";
import { Sidebar } from "@/components/Sidebar";
import { TechnicalNavigationMenu } from "@/lib/navigation-options";
import { Header } from "@/components/header";

export default function TechnicianLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { checkAuth, loading } = useAuth();
  const { user } = useAuthStore();
  const [open, setOpen]= useState(false)

  useEffect(() => {
    checkAuth();
  }, [router]);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-lg">Cargando...</div>
      </div>
    );
  }
  if (user)
    return (
      <div className="flex h-screen bg-background">
        <Sidebar open={open} navigation={TechnicalNavigationMenu} userName={user.name} role={user.role}/>
        <div className="flex flex-1 flex-col overflow-hidden">
          <Header open={open} handleOpen={setOpen} title={user.role} userName={user.name}/>
          <main className="flex-1 overflow-y-auto p-6">{children}</main>
        </div>
      </div>
    );
}
