import AdminLayout from "@/app/_components/AdminLayout";
import {
  DollarSignIcon,
  ShoppingCartIcon,
  UserIcon,
  TrendingUpIcon,
  ArrowUpRightIcon
} from "@animateicons/react/lucide";
export default function Dashboard() {
  const stats = [
    {
      title: "Total Revenue",
      value: "$45,231",
      change: "+12.5%",
      icon: DollarSignIcon,
    },
    { title: "Total Users", value: "2,420", change: "+8.2%", icon: UserIcon },
    {
      title: "Total Orders",
      value: "1,210",
      change: "+5.4%",
      icon: ShoppingCartIcon,
    },
    {
      title: "Growth Rate",
      value: "24.8%",
      change: "+2.1%",
      icon: TrendingUpIcon,
    },
  ];
  return (
    <AdminLayout>
      <div className="space-y-8 p-5 md:p-8">
        {/* Welcome */}
        <section>
          <h2 className="text-2xl font-bold">Welcome back, John! 👋</h2>
          <p className="mt-1 text-sm text-slate-500">
            Here's what's happening with your business today.
          </p>
        </section>

        {/* Stats Cards */}
        <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl border bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-500">{item.title}</p>

                  <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                    <Icon size={20} />
                  </div>
                </div>

                <h3 className="mt-5 text-2xl font-bold">{item.value}</h3>

                <div className="mt-2 flex items-center gap-1 text-sm text-emerald-600">
                  <ArrowUpRightIcon  size={16} />
                  {item.change}
                  <span className="text-slate-400">vs last month</span>
                </div>
              </div>
            );
          })}
        </section>

        
      </div>
    </AdminLayout>
  );
}
