"use client";

import type React from "react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { useAuthStore } from "@/store/auth.store";
import { Sidebar } from "@/components/Sidebar";
import { ReceptionNavigationMenu } from "@/lib/navigation-options";
import { Header } from "@/components/header";

export default function ReceptionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const {user}=useAuthStore()
  const {checkAuth, loading}=useAuth()
  const [open, setOpen] = useState(false)
  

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
if(user) return (
    <div className="flex h-screen bg-background">
      <Sidebar open={open} navigation={ReceptionNavigationMenu} userName={user?.name} role={user?.role}/>
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header title={user.role} userName={user?.name} open={open} handleOpen={setOpen} />
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
}
