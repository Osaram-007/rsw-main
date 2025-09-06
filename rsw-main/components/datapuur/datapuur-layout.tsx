"use client"

import type { ReactNode } from "react"
import { MainLayout } from "@/components/main-layout"
import ProtectedRoute from "@/components/protected-route"

interface DataPuurLayoutProps {
  children: ReactNode
}

export function DataPuurLayout({ children }: DataPuurLayoutProps) {
  return (
    <ProtectedRoute requiredPermission="datapuur:read">
      <MainLayout>
        {children}
      </MainLayout>
    </ProtectedRoute>
  )
}
