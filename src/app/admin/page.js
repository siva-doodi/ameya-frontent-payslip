"use client";

import axios from "axios";
import React, { useState, useEffect } from "react";
import { ArrowPathIcon } from "@heroicons/react/24/outline";
import Button from "../components/Button";
import api from "../utils/api";
import { useRouter } from "next/navigation";
const EmployeeTable = () => {
  const router = useRouter()
  const [empList, setEmpList] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [formDataMap, setFormDataMap] = useState({});
  const [takenLeavesMap, setTakenLeavesMap] = useState({});
  const [date, setDate] = useState("");

  // Fetch employees and latest payslip date
  const fetchData = async () => {
    try {
      const response = await axios.get("http://localhost:5000/admin/employees", {
        withCredentials: true,
      });
      if (response?.data) {
        console.log(response, "////////////////////")
        setDate(response.data.latest_payslip_date);
        const sorted = [...response.data.employees].sort((a, b) => a.empid - b.empid);
        setEmpList(sorted);
      }
    } catch (err) {
      if (err.response?.status === 403) alert("❌ Access Denied: Admins only!");
      else if (err.response?.status === 401) alert("⚠️ Please login first!");
      else console.error("Error fetching employees:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Toggle edit row
  const handleEditClick = async (empid) => {
    setEditingId(editingId === empid ? null : empid);

    if (editingId !== empid) {
      try {
        const res = await api.get("/admin/paydetails", {
          params: { empid, date },
        });
        if (res?.data) {
          setFormDataMap((prev) => ({
            ...prev,
            [empid]: res.data,
          }));
          setTakenLeavesMap((prev) => ({ ...prev, [empid]: "" }));
        }
      } catch (error) {
        console.error("Error fetching pay details:", error);
      }
    }
  };

  // Input change handlers
  const handleInputChange = (empid, e) => {
    const { name, value } = e.target;
    setFormDataMap((prev) => ({
      ...prev,
      [empid]: { ...prev[empid], [name]: value },
    }));
  };

  const handleTakenLeavesChange = (empid, e) => {
    setTakenLeavesMap((prev) => ({
      ...prev,
      [empid]: e.target.value,
    }));
  };

  // Calculate Loss of Pay
  const handleCalculateLOP = (empid) => {
    const formData = formDataMap[empid];
    const taken = parseFloat(takenLeavesMap[empid] || 0);
    const balance = parseFloat(formData.leave_balance || 0);
    const basicPay = parseFloat(formData.net_salary || 0);
    const totalWorkingDays = parseFloat(formData.working_days || 0);

    let newLeaveBalance = balance;
    let lopAmount = 0;

    if (taken > balance) {
      const excessLeaves = taken - balance;
      const perDaySalary = basicPay / totalWorkingDays;
      lopAmount = perDaySalary * excessLeaves;
      newLeaveBalance = 0;
    } else {
      newLeaveBalance = balance - taken;
      lopAmount = 0;
    }

    setFormDataMap((prev) => ({
      ...prev,
      [empid]: {
        ...prev[empid],
        leave_balance: newLeaveBalance.toFixed(2),
        loss_of_pay: lopAmount.toFixed(2),
      },
    }));

    setTakenLeavesMap((prev) => ({
      ...prev,
      [empid]: "",
    }));
  };

  // Refresh form data
  const handleRefresh = (empid) => {
    handleEditClick(empid);
  };

  const handlesalarydash =()=>{
    
  }

  // Submit updated pay details
  const handleSubmit = async (e, empid) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/admin/updatepaydetails",
        { empid, date, ...formDataMap[empid] },
        { withCredentials: true }
      );
      console.log("Updated Employee:", res.data);
      setEditingId(null);
      fetchData()
    } catch (error) {
      console.error("Error updating employee pay details:", error);
    }
  };

  return (
    <div className="p-8 bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 min-h-screen">
      <div className="max-w-5xl mx-auto bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl overflow-hidden border border-gray-200">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white text-sm uppercase tracking-wide">
              <th className="p-4 text-left">Sr. No</th>
              <th className="p-4 text-left">Emp ID</th>
              <th className="p-4 text-left">Name</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {empList.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-6 text-center text-gray-500">
                  No employees found
                </td>
              </tr>
            ) : (
              empList.map((emp, index) => (
                <React.Fragment key={emp.empid}>
                  <tr className="even:bg-gray-50 odd:bg-white hover:bg-indigo-50 transition">
                    <td className="p-4">{index + 1}</td>
                    <td className="p-4 font-medium text-gray-700">{emp.empid}</td>
                    <td className="p-4 uppercase">{emp.employee_name}</td>
                    <td className="p-4">
                      <button
                        className={`px-3 py-1 text-xs font-semibold rounded-full shadow-md ${emp.update
                            ? "bg-green-100 text-green-700 border border-green-300"
                            : "bg-red-100 text-red-700 border border-red-300"
                          }`}
                      >
                        {emp.update ? "Active" : "Inactive"}
                      </button>

                    </td>
                    <td className="p-4">
                      <Button onClick={() => handleEditClick(emp.empid)}>
                        {editingId === emp.empid ? "Close" : "Edit"}
                      </Button>
                    </td>
                  </tr>

                  {editingId === emp.empid && formDataMap[emp.empid] && (
                    <tr key={`edit-${emp.empid}`}>
                      <td colSpan={5} className="bg-gray-50 p-6">
                        <form
                          onSubmit={(e) => handleSubmit(e, emp.empid)}
                          className="grid grid-cols-2 gap-4"
                        >
                          <div className="flex flex-col">
                            <label className="mb-1 text-sm font-medium text-gray-700">
                              Leave Balance
                            </label>
                            <input
                              type="text"
                              name="leave_balance"
                              value={formDataMap[emp.empid].leave_balance || ""}
                              onChange={(e) => handleInputChange(emp.empid, e)}
                              className="p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400"
                            />
                          </div>

                          <div className="flex flex-col">
                            <label className="mb-1 text-sm font-medium text-gray-700">
                              Leaves Taken
                            </label>
                            <input
                              type="number"
                              value={takenLeavesMap[emp.empid] || ""}
                              onChange={(e) => handleTakenLeavesChange(emp.empid, e)}
                              className="p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400"
                            />
                          </div>

                          <div className="col-span-2 flex justify-start items-center gap-4 cursor-pointer">
                            <button
                              type="button"
                              onClick={() => handleCalculateLOP(emp.empid)}
                              className="px-4 py-2 bg-gradient-to-r from-orange-400 to-red-500 text-white rounded-lg shadow-md hover:opacity-90"
                            >
                              Calculate LOP
                            </button>
                            <ArrowPathIcon
                              className="h-6 w-6 text-blue-500 cursor-pointer"
                              onClick={() => handleRefresh(emp.empid)}
                            />
                          </div>

                          {formDataMap[emp.empid].loss_of_pay && (
                            <div className="col-span-2 text-lg font-semibold text-red-600">
                              Loss of Pay: ₹{formDataMap[emp.empid].loss_of_pay}
                            </div>
                          )}

                          <div className="col-span-2 flex justify-end">
                            <button
                              type="submit"
                              className="px-6 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-lg shadow-md hover:opacity-90"
                            >
                              Save
                            </button>
                          </div>
                        </form>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))
            )}
          </tbody>
        </table>
      </div>
        <Button onClick={handlesalarydash}>Salary Dashboard</Button>
    </div>
  );
};

export default EmployeeTable;
