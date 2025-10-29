// components/Button.js
"use client";

export default function Button({ children, onClick, type = "button" }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className="cursor-pointer px-3 py-1.5 bg-gradient-to-r from-teal-400 to-green-500 text-white text-xs rounded-lg shadow-md hover:opacity-90 transition-opacity"
    >
      {children}
    </button>
  );
}
