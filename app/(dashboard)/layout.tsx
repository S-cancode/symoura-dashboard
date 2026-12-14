import { Sidebar } from "@/components/layout";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#F5F3F0]">
      <Sidebar />
      <main className="ml-64">{children}</main>
    </div>
  );
}
