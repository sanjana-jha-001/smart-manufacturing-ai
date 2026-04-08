import { ReactNode } from "react";
import { Sidebar } from "./sidebar";

export function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-[100dvh] flex bg-background text-foreground selection:bg-primary/20">
      <Sidebar />
      <main className="flex-1 flex flex-col min-w-0 h-[100dvh] overflow-y-auto">
        <div className="p-8 mx-auto w-full max-w-7xl flex-1 flex flex-col">
          {children}
        </div>
      </main>
    </div>
  );
}
