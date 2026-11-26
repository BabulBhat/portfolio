"use client";
import { useRouter } from "next/navigation";
import { MenuIcon, SearchIcon, BellIcon } from "@animateicons/react/lucide";
import { useSelector } from "react-redux";
export default function AdminHeader() {
  const router = useRouter();
  
  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/admin");
  };
  return (
    <header className="flex h-20 items-center justify-between border-b bg-white px-5 md:px-8">
      <div className="flex items-center gap-3">
        <button className="lg:hidden">
          <MenuIcon />
        </button>
        <h2 className="text-xl font-bold">Dashboard</h2>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden items-center gap-2 rounded-xl bg-slate-100 px-4 py-2 md:flex">
          <SearchIcon size={18} />
          <input
            placeholder="Search..."
            className="w-36 bg-transparent text-sm outline-none"
          />
        </div>

        <BellIcon size={20} />

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-100 font-bold text-red-600">
          JD
        </div>
        <button className="" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </header>
  );
}
