"use client"
import { LayoutDashboardIcon } from "@animateicons/react/lucide";
import Link from "next/link";
import { usePathname } from "next/navigation";
export default function AdminSidebar() {
  const pathname = usePathname();
  return (
    <aside className="fixed left-0 top-0 hidden h-screen w-64 border-r bg-white p-6 lg:block">
      <h1 className="mb-10 text-2xl font-bold text-red-600">DashBoard.</h1>

      <nav className="space-y-2">
        {[
          { icon: <LayoutDashboardIcon />, label: "Dashboard", url: "/admin/dashboard" },
          { icon: <LayoutDashboardIcon />, label: "Category", url: "/admin/category" },
          { icon: <LayoutDashboardIcon />, label: "Portfolio", url: "/admin/portfolio" },
          { icon: <LayoutDashboardIcon />, label: "Blog" },
          { icon: <LayoutDashboardIcon />, label: "Enquiry" }
        ].map((item) => {
          const isactive = pathname === item.url;
          return (
            <Link
              href={item.url ?? "#"}
              key={item.label}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 ${isactive
                  ? "bg-red-600 text-white"
                  : "text-slate-500 hover:bg-slate-100"
                }`}
            >
              {item.icon}
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
