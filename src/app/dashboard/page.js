"use client";
import axios from "axios";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
export default function DashboardPage() {
    const months = [
        {
            date: "2025-01", month: "January"
        },
        {
            date: "2025-02", month: "February"
        },
        {
            date: "2025-03", month: "March"
        }, , {
            date: "2025-04", month: "April"
        },
        , {
            date: "2025-05", month: "May"
        },
        , {
            date: "2025-06", month: "June"
        },
        , {
            date: "2025-07", month: "July"
        },
        , {
            date: "2025-08", month: "August"
        }, {
            date: "2025-09", month: "September"
        }, {
            date: "2025-10", month: "October"
        }, {
            date: "2025-11", month: "November"
        }, {
            date: "2025-12", month: "December"
        }
    ];
    const router =useRouter();
    const searchParams = useSearchParams();
    const empid = searchParams.get("id");
    const [selected, setSelected] = useState(null);
    const handleButton = async (date) => {
        router.push(`/payslip?id=${empid}&date=${date}`)
    }
    return (
        <div className="min-h-screen flex justify-center items-center bg-gradient-to-r from-sky-100 via-sky-200 to-sky-300 p-10">
            <div>
                <h1 className="text-5xl font-extrabold text-center text-sky-700 drop-shadow-lg">
                    📅 Dashboard
                </h1>
                <p className="text-center text-gray-600 mt-2 mb-10">
                    Select a month to view your reports
                </p>

                {/* Month buttons */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
                    {months.map((month, index) => (
                        <button
                            key={index}
                            onClick={() => handleButton(month.date)}
                            className={`p-6 cursor-pointer rounded-2xl shadow-lg transition-all 
              ${selected === month
                                    ? "bg-sky-600 text-white scale-105"
                                    : "bg-white text-sky-700 hover:bg-sky-100"
                                }
            `}
                        >
                            <span className="block text-lg font-semibold">{month.month}</span>
                        </button>
                    ))}
                </div>

                {/* Selected month */}
                {selected && (
                    <div className="mt-12 text-center">
                        <h2 className="text-2xl font-bold text-sky-800">
                            📊 You selected: <span className="text-sky-600">{selected}</span>
                        </h2>
                        <p className="text-gray-600 mt-2">
                            Display detailed data for <span className="font-medium">{selected}</span> here...
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
