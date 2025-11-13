import { AppSidebar } from "@/components/ui/layouts/AppSidebar";
import ProfileToggle from "@/components/ui/layouts/ProfileToggle";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="w-full">
        <div className="flex justify-between items-center p-3 border-b">
          <SidebarTrigger />
          <ProfileToggle />
        </div>
        <div className="p-3">{children}</div>
      </main>
    </SidebarProvider>
  );
}
