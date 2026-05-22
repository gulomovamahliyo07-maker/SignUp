// App.jsx
import { useState } from "react";
import { Header } from "./components/Header";
import { AuthModal } from "./components/AuthModal";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [userName, setUserName] = useState("");

  const handleLoginClick = () => {
    setShowModal(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserName("");
  };

  const handleAuthSuccess = (name) => {
    setUserName(name);
    setIsLoggedIn(true);
    setShowModal(false);
  };

  return (
    <>
      <Header 
        isLoggedIn={isLoggedIn}
        userName={userName}
        onLoginClick={handleLoginClick}
        onLogout={handleLogout}
      />
      
      <main className="min-h-screen bg-gray-950 pt-20 flex items-center justify-center">
        <div className="text-center text-white">
          <h1 className="text-3xl font-bold mb-4">
            {isLoggedIn ? `Xush kelibsiz, ${userName}!` : "Xush kelibsiz!"}
          </h1>
          <p className="text-gray-400">
            {isLoggedIn 
              ? "Siz tizimga kirdingiz. Akkauntingizdan foydalanishingiz mumkin." 
              : "Iltimos, kirish yoki ro'yxatdan o'tish uchun yuqoridagi tugmani bosing."}
          </p>
        </div>
      </main>

      {showModal && (
        <AuthModal
          onClose={() => setShowModal(false)}
          onSuccess={handleAuthSuccess}
        />
      )}
    </>
  );
}