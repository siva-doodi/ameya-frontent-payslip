"use client";
import React, { useState, useEffect } from "react";
import SalaryTable from "../components/Table";
import axios from "axios";
import api from "../utils/api";
const SalaryDashboard = () => {
    const [salaryData, setSalaryData] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        getSalaryData();
    }, []);
    const getSalaryData = async () => {
        try {
           const res = await api.get("/admin/salarydetails");
            if (res && res.data) {
                console.log("++++++++++++++++",res)
                // Handle different response shapes
                const rows = Array.isArray(res.data)
                    ? res.data
                    : res.data.data || res.data.payslips || [];

                setSalaryData(rows);
                console.log("Salary rows →", rows);
            }
            
        } catch (err) {
            console.error("Error fetching salary data:", err.message);
        } finally {
            setLoading(false);
        }
    };


    return (
        <div className="p-6 bg-gray-50 min-h-screen">
            <h1 className="text-xl font-bold text-sky-700 mb-4">Salary Dashboard</h1>

            {loading ? (
                <p className="text-gray-500 text-sm">Loading salary data...</p>
            ) : (
                <SalaryTable payslips={salaryData} />
            )}
        </div>
    );
};

export default SalaryDashboard;
