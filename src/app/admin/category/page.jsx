"use client";
import AdminLayout from "@/app/_components/AdminLayout";
import {
  addcategory,
  getcategory,
  updatecategory,
} from "@/app/redux/admin/category/categorySlice";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";

export default function Category() {
  const [cate, setCate] = useState({
    category: "",
    editId: "",
  });

  const [search, setSearch] = useState("");
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getcategory());
  }, [dispatch]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCate({
      ...cate,
      [name]: value,
    });
  };

  const handleSave = async () => {
    const { category } = cate;
    if (category == "") {
      toast.error("All Field Required.");
    } else {
      if (cate.editId) {
        const result = await dispatch(updatecategory(cate));
        if (result.payload.success !== false) {
          toast.success("Category Update Successfully.");
          setCate({
            category: "",
            editId: "",
          });
          // Refresh category list
          dispatch(getcategory());
        } else {
          toast.error("Failed");
        }
      } else {
        const data = await dispatch(addcategory(cate));
        if (data.payload.success !== false) {
          toast.success("Category Save Successfully.");
          setCate({
            category: "",
          });
          // Refresh category list
          dispatch(getcategory());
        } else {
          toast.error("Failed");
        }
      }
    }
  };

  // EDIT CATEGORY BY ID
  const handleEdit = (item) => {
    setCate({
      category: item.categoryname,
      editId: item._id,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const { data, loading, error } = useSelector((state) => state.CategorySlice);

  const filteredCategories = data?.alldata?.filter((item) =>
    item.categoryname?.toLowerCase().includes(search.toLowerCase()),
  );

  // Delete Category
  const handleDel = (id) => {
    console.log(id);
  };

  return (
    <AdminLayout>
      <div className="bg-white p-6 rounded-xl border border-gray-100">
        <h2 className="text-xl font-bold text-gray-800 mb-5">ADD CATEGORY</h2>

        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Category Name
          </label>

          <input
            type="text"
            onChange={handleChange}
            name="category"
            value={cate.category}
            placeholder="Enter category name..."
            className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none transition-all focus:border-red-500 focus:ring-2 focus:ring-red-100 placeholder:text-gray-400"
          />
        </div>

        <button
          className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg shadow-sm transition-all duration-200 active:scale-[0.98]"
          onClick={handleSave}
        >
          {cate.editId ? "Update Category" : "Save Category"}
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden p-6">
        <div className="py-5 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-800">Category List</h2>

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search category..."
            className="border border-gray-300 rounded-lg px-4 py-2 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-red-600 text-white rounded-lg overflow-hidden">
              <tr>
                <th className="px-6 py-4">Sl no</th>
                <th className="px-6 py-4">Category Name</th>
                <th className="px-6 py-4 text-center">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td>Loading Categories</td>
                </tr>
              ) : filteredCategories?.length > 0 ? (
                filteredCategories.map((item, index) => {
                  return (
                    <tr
                      key={item._id}
                      className="hover:bg-red-50 transition-colors"
                    >
                      <td className="px-6 py-4 text-gray-600">{index + 1}</td>

                      <td className="px-6 py-4 font-medium text-gray-800">
                        {item.categoryname}
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex justify-center gap-2">
                          <button
                            className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded-md text-sm"
                            onClick={() => handleEdit(item)}
                          >
                            Edit
                          </button>

                          <button
                            className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-md text-sm"
                            onClick={() => {
                              handleDel(item._id);
                            }}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td>No Records Found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
