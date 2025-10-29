import Image from "next/image";
import React from "react";
import Link from "next/link";
export default function Home() {
  return (
    <>
      <div className="flex items-center justify-center min-h-screen bg-sky-100">
        <div className="p-20 bg-white shadow-lg rounded-md">
          <h1 className="text-5xl font-bold text-sky-700">
            🚀 Hello Ameya
          </h1>
          <div className=" flex justify-center items-center gap-4 mt-10">
            <Link href="/login">
              <button className=" cursor-pointer rounded-md bg-blue-600 py-2 px-4 border border-transparent text-center text-sm text-white transition-all shadow-md hover:shadow-lg focus:bg-blue-700 focus:shadow-none active:bg-blue-700 hover:bg-blue-700 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none ml-2" type="button">
                Login
              </button>
            </Link>
            <button className="cursor-pointer rounded-md bg-green-600 py-2 px-4 border border-transparent text-center text-sm text-white transition-all shadow-md hover:shadow-lg focus:bg-green-700 focus:shadow-none active:bg-green-700 hover:bg-green-700 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none ml-2" type="button">
              Register
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
