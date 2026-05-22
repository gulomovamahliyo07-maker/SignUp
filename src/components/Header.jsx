// Header.jsx
import { useState } from "react";

export function Header({ isLoggedIn, userName, onLoginClick, onLogout }) {
  return (
    <header className="fixed top-0 left-0 right-0 bg-gray-900 border-b border-gray-800 px-6 py-4 flex justify-between items-center z-50">
      <div className="text-white text-xl font-bold">MYAPP</div>
      
      <div className="flex gap-3">
        {!isLoggedIn ? (
          <button
            onClick={onLoginClick}
            className="px-5 py-2 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-black font-semibold transition"
          >
            Kirish
          </button>
        ) : (
          <div className="flex items-center gap-3">
            <span className="text-gray-300">👋 {userName || "Foydalanuvchi"}</span>
            <button
              onClick={onLoginClick}
              className="px-4 py-2 rounded-xl bg-gray-700 hover:bg-gray-600 text-white transition"
            >
              Akkauntim
            </button>
            <button
              onClick={onLogout}
              className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white transition"
            >
              Chiqish
            </button>
          </div>
        )}
      </div>
    </header>
  );
}