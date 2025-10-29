"use client";

import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
export default function LoginPage() {
 const router = useRouter(); 
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const handleForm = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:5000/api/auth/login', { email, password }, { withCredentials: true } )
            if(response.data.role == 'admin'){
                router.push(`/salary_dashboard`)
            }else{
                router.push(`/dashboard?id=${response.data.id}`)
            }
            console.log(response,"--------------------");
        } catch (error) {
            console.log(error)
        }
    }
    return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-sky-200 via-sky-300 to-sky-400">
            <div className="w-full max-w-md p-8 bg-white shadow-2xl rounded-2xl">
                <h1 className="text-4xl font-extrabold text-sky-700 text-center">
                    🚀 Login
                </h1>
                <p className="text-gray-500 text-center mt-2">
                    Welcome back! Please enter your details.
                </p>
                <form className="mt-6 space-y-5" onSubmit={handleForm}>
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-2">
                            Email
                        </label>
                        <input
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            type="email"
                            placeholder="Enter your email"
                            className="w-full px-4 py-3 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 text-gray-700"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-2">
                            Password
                        </label>
                        <input
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            type="password"
                            placeholder="Enter your password"
                            className="w-full px-4 py-3 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 text-gray-700"
                        />
                    </div>

                    {/* Remember + Forgot Password */}
                    <div className="flex items-center justify-between text-sm">
                        <label className="flex items-center gap-2">
                            <input type="checkbox" className="w-4 h-4 text-sky-600 border-gray-300 rounded" />
                            Remember me
                        </label>
                        <a href="#" className="text-sky-600 hover:underline">
                            Forgot password?
                        </a>
                    </div>
                    <button
                        type="submit"
                        className="w-full py-3 mt-2 bg-sky-600 hover:bg-sky-700 text-white font-semibold rounded-lg shadow-md transition-all"
                    >
                        Login
                    </button>
                </form>
                <p className="text-center text-gray-600 text-sm mt-6">
                    Don’t have an account?{" "}
                    <a href="/register" className="text-sky-600 font-semibold hover:underline">
                        Register
                    </a>
                </p>
            </div>
        </div>
    );
}
