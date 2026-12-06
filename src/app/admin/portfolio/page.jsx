import AdminLayout from "@/app/_components/AdminLayout";

export default function Portfolio() {
  return (
    <AdminLayout>
      <div className="space-y-8 p-5 md:p-8">
        <section>
          <h2 className="text-2xl font-bold">Portfolio</h2>
        </section>
        
        {/* All Form Field */}

        <div>
            <label htmlFor="">Category Name</label>
        </div>
      </div>
    </AdminLayout>
  );
}
