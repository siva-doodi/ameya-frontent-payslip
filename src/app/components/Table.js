"use client";
import axios from "axios";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Button from "./Button";

const formatCurrency = (v) =>
  v == null
    ? "-"
    : Number(v).toLocaleString("en-IN", { maximumFractionDigits: 2 });

const SalaryTable = ({ payslips = [] }) => {
  const today = new Date();
  const router = useRouter();
  const [popUp, setPopUp] = useState(false);
  const [workingDays, setWorkingDays] = useState("");
  const [date, setDate] = useState("");

  const yearMonth = today.toISOString().slice(0, 7);

  // ✅ Open popup
  const geneartePopUp = () => {
    setPopUp(true);
  };

  // ✅ Navigate to edit page
  const handleEdit = (data) => {
    if (data.slug) {
      router.push(`/salary-details/${data.slug}`);
    }
  };

  // ✅ Generate payslips
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        date: date || yearMonth,
        working_days: workingDays,
      };

      console.log("Sending payload:", payload);

      const response = await axios.post(
        "http://localhost:5000/admin/generate-payslips",
        payload,
        {
          withCredentials: true,
          headers: { "Content-Type": "application/json" },
        }
      );

      if (response.status === 200) {
        console.log("Payslips generated:", response.data);
        router.push(`/admin`);
      }

      setPopUp(false); // ✅ close popup
    } catch (err) {
      console.error(
        "Error generating payslips:",
        err.response?.data || err.message
      );
    }
  };

  // ✅ Back to dashboard
  const handleadminpage = () => {
    router.push(`/admin`);
  };

  // ✅ Ensure payslips are sorted by sal_id (ascending)
  const sortedPayslips = [...payslips].sort((a, b) => a.sal_id - b.sal_id);
 const handlePDF=(id)=>{
   router.push(`/payslip?id=${id}&date=${yearMonth}`);
 }
  return (
    <>
      {/* Popup */}
      {popUp && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-[90%] max-w-md p-6 relative animate-fadeIn">
            {/* Close button */}
            <button
              onClick={() => setPopUp(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
            >
              ✖
            </button>

            <h2 className="text-lg font-semibold text-sky-700 mb-4 text-center">
              Enter Salary Details
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Date (Year-Month)
                </label>
                <input
                  type="month"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-400"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Working Days
                </label>
                <input
                  type="number"
                  value={workingDays}
                  onChange={(e) => setWorkingDays(e.target.value)}
                  required
                  min="1"
                  max="31"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-400"
                />
              </div>
              <Button type="submit">Save</Button>
            </form>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="p-4">
        <div className="overflow-x-auto bg-white rounded-2xl shadow-lg border border-gray-100">
          <table className="min-w-[1200px] w-full table-auto border-collapse">
            <thead className="bg-gradient-to-r from-sky-50 to-indigo-50">
              <tr>
                {[
                  "ID",
                  "Emp ID",
                  "Name",
                  "Basic",
                  "HRA",
                  "Other Allow.",
                  "PF",
                  "Prof. Tax",
                  "Income Tax",
                  "Total Earnings",
                  "Total Deductions",
                  "Net Salary",
                  // "Leave Balance",
                  "Actions",
                ].map((h, idx) => (
                  <th
                    key={idx}
                    className="p-3 text-xs font-semibold text-sky-700 border-b border-gray-200 text-center"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sortedPayslips.length === 0 ? (
                <tr>
                  <td
                    colSpan={15}
                    className="p-8 text-center text-sm text-gray-500"
                  >
                    No payslips to display
                  </td>
                </tr>
              ) : (
                sortedPayslips.map((p, i) => (
                  <tr
                    key={p.sal_id ?? i}
                    className={`hover:bg-sky-50 ${
                      i % 2 === 0 ? "bg-white" : "bg-slate-50"
                    }`}
                  >
                    <td className="p-3 text-xs text-center text-sky-800 font-medium border-b border-gray-100">
                      {p.sal_id}
                    </td>
                    <td className="p-3 text-xs text-center border-b border-gray-100">
                      {p.empid}
                    </td>
                    <td className="p-3 text-xs text-center border-b border-gray-100">
                      {p.employee_name}
                    </td>
                    <td className="p-3 text-xs text-center border-b border-gray-100">
                      {formatCurrency(p.basic_pay)}
                    </td>
                    <td className="p-3 text-xs text-center border-b border-gray-100">
                      {formatCurrency(p.hra)}
                    </td>
                    <td className="p-3 text-xs text-center border-b border-gray-100">
                      {formatCurrency(p.other_allowance)}
                    </td>
                    <td className="p-3 text-xs text-center border-b border-gray-100">
                      {formatCurrency(p.pf)}
                    </td>
                    <td className="p-3 text-xs text-center border-b border-gray-100">
                      {formatCurrency(p.professional_tax)}
                    </td>
                    <td className="p-3 text-xs text-center border-b border-gray-100">
                      {formatCurrency(p.income_tax)}
                    </td>
                    <td className="p-3 text-xs text-center font-semibold border-b border-gray-100">
                      {formatCurrency(p.total_earnings)}
                    </td>
                    <td className="p-3 text-xs text-center text-red-600 border-b border-gray-100">
                      {formatCurrency(p.total_deductions)}
                    </td>
                    <td className="p-3 text-xs text-center text-green-600 font-semibold border-b border-gray-100">
                      {formatCurrency(p.net_salary)}
                    </td>
                    {/* <td className="p-3 text-xs text-center border-b border-gray-100">
                      {p.leave_balance}
                    </td> */}
                    <td className="p-3 flex gap-1  text-xs text-center border-b border-gray-100">
                      <Button onClick={() => handleEdit(p)}>Edit</Button>
                      <button className="cursor-pointer px-3 py-1.5 bg-gradient-to-r bg-cyan-500 text-white text-xs rounded-lg shadow-md hover:opacity-90 transition-opacity" onClick={()=>handlePDF(p.empid)}>PDF</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer Section */}
        {sortedPayslips.length > 0 && (
          <div className="mt-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div className="text-sm text-gray-600">
              Showing {sortedPayslips.length} employee(s)
            </div>

            <div className="flex items-center gap-4">
              <div>
                <Button>{yearMonth}</Button> 
              </div>
              <div>
                <Button onClick={geneartePopUp}>Generate payslips</Button>
              </div>
              <div>
                <Button onClick={handleadminpage}>Dashboard</Button>
              </div>
              <div className="px-3 py-2 bg-white border border-gray-100 rounded-lg shadow-sm text-sm">
                Total Net:{" "}
                <span className="font-semibold text-green-600">
                  ₹{" "}
                  {formatCurrency(
                    sortedPayslips.reduce(
                      (s, it) => s + Number(it.net_salary || 0),
                      0
                    )
                  )}
                </span>
              </div>
              <div className="px-3 py-2 bg-white border border-gray-100 rounded-lg shadow-sm text-sm">
                Total Deductions:{" "}
                <span className="font-semibold text-red-600">
                  ₹{" "}
                  {formatCurrency(
                    sortedPayslips.reduce(
                      (s, it) => s + Number(it.total_deductions || 0),
                      0
                    )
                  )}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default SalaryTable;
