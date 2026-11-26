"use client";

import { useState, useEffect, type ReactNode } from "react";
import AppSidebar from "./AppSidebar";
import AppHeader from "./AppHeader";
import { useAnalysisStore } from "@/store/useAnalysisStore";

interface AppLayoutProps {
    children: ReactNode;
}

export default function AppLayout({
    children,
}: AppLayoutProps) {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    useEffect(() => {
        void useAnalysisStore.persist.rehydrate();
    }, []);

    return (
        <div className="min-h-screen bg-slate-50">
            {sidebarOpen && (
                <button
                    aria-label="Close navigation"
                    onClick={() => setSidebarOpen(false)}
                    className="fixed inset-0 z-40 bg-black/40 lg:hidden"
                />
            )}

            <AppSidebar
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
            />

            <div className="min-h-screen lg:ml-60">
                <AppHeader
                    onMenuClick={() => setSidebarOpen(true)}
                />

                <main className="p-4 sm:p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}