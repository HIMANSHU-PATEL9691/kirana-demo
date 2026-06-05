import { Outlet, createFileRoute } from "@tanstack/react-router";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { InventoryProvider } from "@/lib/inventory-store";
import { Toaster } from "@/components/ui/sonner";

export const Route = createFileRoute("/_app")({
  component: AppLayout,
});

function AppLayout() {
  return (
    <InventoryProvider>
      <SidebarProvider>
        <div className="min-h-screen flex w-full bg-background">
          <AppSidebar />
          <div className="flex-1 flex flex-col min-w-0">
            <header className="h-14 flex items-center justify-between border-b bg-card px-4 sticky top-0 z-10">
              <div className="flex items-center gap-2">
                <SidebarTrigger />
                <span className="text-sm font-medium text-muted-foreground hidden sm:inline">
                  Smart Kirana ERP
                </span>
              </div>
              <div className="text-right hidden sm:block">
                <div className="text-sm font-medium leading-tight">Ramesh Kumar</div>
                <div className="text-xs text-muted-foreground leading-tight">Owner / Admin</div>
              </div>
            </header>
            <main className="flex-1 p-4 md:p-6 overflow-auto">
              <Outlet />
            </main>
          </div>
          <Toaster richColors position="top-right" />
        </div>
      </SidebarProvider>
    </InventoryProvider>
  );
}
