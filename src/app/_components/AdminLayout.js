import AdminFooter from "./AdminFooter";
import AdminHeader from "./AdminHeader";
import AdminSidebar from "./AdminSidebar";

export default function AdminLayout({ children }) {
  return (
    <>
      <AdminHeader />
      <AdminSidebar />
      <main className="lg:ml-64">{children}</main>
      <AdminFooter />
    </>
  );
}
