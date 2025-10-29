"use client";

import { use, useEffect, useState } from "react";
import { notFound } from "next/navigation";
import api from "@/app/utils/api";
import Button from "@/app/components/Button";
import { useRouter } from "next/navigation";
export default function SalaryDetailsPage({ params }) {
  const { slug } = use(params);
  const router = useRouter()
  const [salaryData, setSalaryData] = useState(null);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const getData = async () => {
      try {
        const res = await api.get(`/admin/salary-details?slug=${slug}`);
        setSalaryData(res.data.data);
        setFormData(res.data.data);
      } catch (err) {
        console.error("Error fetching salary details:", err);
        notFound();
      } finally {
        setLoading(false);
      }
    };

    getData();
  }, [slug]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      const res = await api.put("/admin/edit-salarie", formData);
      setMessage("✅ Salary details updated successfully!");
      if  (res.status === 200){
        router.push(`/salary_dashboard`)
      }
    } catch (err) {
      console.error("Error updating salary details:", err);
      setMessage("❌ Failed to update salary details.");
    } finally {
      setSaving(false);
    }
  };

  if (loading)
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin h-6 w-6 border-4 border-sky-600 border-t-transparent rounded-full"></div>
        <span className="ml-2 text-sky-600">Loading salary details...</span>
      </div>
    );

  if (!salaryData) return <p className="text-red-600">No data found</p>;

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="rounded-2xl shadow-lg border border-gray-200 p-6 bg-white">
        <h1 className="text-2xl font-bold text-sky-700 mb-6">
          ✨ Edit Salary Details
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Employee ID
            </label>
            <input
              type="text"
              name="empid"
              value={formData.empid || ""}
              disabled
              className="w-full border border-gray-300 rounded-md p-2 bg-gray-100 cursor-not-allowed"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Basic Pay
            </label>
            <input
              type="text"
              name="basic_pay"
              value={formData.basic_pay || ""}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              HRA
            </label>
            <input
              type="text"
              name="hra"
              value={formData.hra || ""}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Total Earnings
            </label>
            <input
              type="text"
              name="total_earnings"
              value={formData.total_earnings || ""}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Total Deductions
            </label>
            <input
              type="text"
              name="total_deductions"
              value={formData.total_deductions || ""}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Leave Balance
            </label>
            <input
              type="text"
              name="leave_balance"
              value={formData.leave_balance || ""}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Net Salary
            </label>
            <input
              type="text"
              name="net_salary"
              value={formData.net_salary || ""}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2"
            />
          </div>
          <div className="w-full">
            <Button type="submit" className="w-full"
              disabled={saving}>{saving ? "Saving..." : "Save Changes"}</Button>
          </div>
        </form>

        {message && (
          <p className="mt-4 text-center text-sm font-medium text-gray-700">
            {message}
          </p>
        )}
      </div>
    </div>
  );
}
