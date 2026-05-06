import { Sidebar } from "@/components/dashboard/sidebar";
import { Navbar } from "@/components/layout/navbar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Mesh for Dashboard */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-black/40 backdrop-blur-[2px]" />
      </div>

      {/* We keep the global navbar but it might be overlapping. We'll use the dock. */}
      <Navbar />

      <div className="relative z-10 flex pt-20">
        <Sidebar />
        
        {/* Main Content Area */}
        <main className="flex-1 md:ml-24 lg:ml-72 p-4 md:p-6 lg:p-8 pb-24 md:pb-8 min-h-[calc(100vh-5rem)]">
          {children}
        </main>
      </div>
    </div>
  );
}
