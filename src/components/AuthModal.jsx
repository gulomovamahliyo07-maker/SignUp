// AuthModal.jsx
import { useState } from "react";

export function AuthModal({ onClose, onSuccess }) {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [loginType, setLoginType] = useState("email");
  const [inputValue, setInputValue] = useState("");
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors] = useState({});
  const [sliderPosition, setSliderPosition] = useState(1);

  const handleLoginTypeChange = (type) => {
    if (type === loginType) return;
    const newPosition = type === "telefon" ? 0 : 1;
    setSliderPosition(newPosition);
    setTimeout(() => {
      setLoginType(type);
      setInputValue("");
      setErrors({});
    }, 200);
  };

  function validate() {
    const e = {};
    
    if (loginType === "email" && !inputValue.includes("@")) {
      e.inputValue = "Email noto'g'ri";
    }
    if (loginType === "telefon" && inputValue.trim().length < 9) {
      e.inputValue = "Telefon noto'g'ri (kamida 9 raqam)";
    }
    
    if (!isLoginMode) {
      if (!name.trim()) e.name = "Ism kiritilishi shart";
      if (!surname.trim()) e.surname = "Familiya kiritilishi shart";
    }
    
    if (password.length < (isLoginMode ? 1 : 6)) {
      e.password = isLoginMode ? "Parol kiritish shart" : "Parol kamida 6 ta belgi";
    }
    
    return e;
  }

  function handleSubmit() {
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    
    if (isLoginMode) {
      onSuccess(name || inputValue || "Foydalanuvchi");
    } else {
      onSuccess(name);
    }
  }

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 rounded-2xl p-6 w-full max-w-sm relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white text-xl"
        >
          ✕
        </button>

        <h1 className="text-white text-xl font-bold text-center mb-5">
          {isLoginMode ? "Kirish" : "Akkaunt yaratish"}
        </h1>

        {/* Kirish / Ro'yxatdan o'tish switcher */}
        <div className="flex bg-gray-800 rounded-xl p-1 mb-5">
          <button
            onClick={() => {
              setIsLoginMode(true);
              setErrors({});
            }}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              isLoginMode
                ? "bg-gray-600 text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            Kirish
          </button>
          <button
            onClick={() => {
              setIsLoginMode(false);
              setErrors({});
            }}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              !isLoginMode
                ? "bg-gray-600 text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            Ro‘yxatdan o‘tish
          </button>
        </div>

        {/* Telefon / Email switcher */}
        <div className="relative flex bg-gray-800 rounded-xl p-1 mb-5">
          <div
            className="absolute top-1 bottom-1 w-1/2 bg-gray-600 rounded-lg transition-all duration-300 ease-out"
            style={{
              left: sliderPosition === 0 ? "4px" : "calc(50% + 2px)",
              width: "calc(50% - 8px)",
            }}
          />
          
          <button
            onClick={() => handleLoginTypeChange("telefon")}
            className={`relative z-10 flex-1 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              loginType === "telefon"
                ? "text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            Telefon
          </button>
          <button
            onClick={() => handleLoginTypeChange("email")}
            className={`relative z-10 flex-1 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              loginType === "email"
                ? "text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            Email
          </button>
        </div>

        {/* Input maydonlari */}
        <div className="mb-3">
          <input
            type={loginType === "email" ? "email" : "tel"}
            placeholder={loginType === "email" ? "Email" : "Telefon raqam"}
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value);
              setErrors((p) => ({ ...p, inputValue: "" }));
            }}
            className={`w-full bg-gray-800 text-white placeholder-gray-500 rounded-xl px-4 py-3 text-sm outline-none border transition-all ${
              errors.inputValue
                ? "border-red-500"
                : "border-transparent focus:border-gray-600"
            }`}
          />
          {errors.inputValue && (
            <p className="text-red-400 text-xs mt-1 pl-1">{errors.inputValue}</p>
          )}
        </div>

        {!isLoginMode && (
          <>
            <div className="mb-3">
              <input
                type="text"
                placeholder="Ism"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setErrors((p) => ({ ...p, name: "" }));
                }}
                className={`w-full bg-gray-800 text-white placeholder-gray-500 rounded-xl px-4 py-3 text-sm outline-none border transition-all ${
                  errors.name
                    ? "border-red-500"
                    : "border-transparent focus:border-gray-600"
                }`}
              />
              {errors.name && (
                <p className="text-red-400 text-xs mt-1 pl-1">{errors.name}</p>
              )}
            </div>

            <div className="mb-3">
              <input
                type="text"
                placeholder="Familiya"
                value={surname}
                onChange={(e) => {
                  setSurname(e.target.value);
                  setErrors((p) => ({ ...p, surname: "" }));
                }}
                className={`w-full bg-gray-800 text-white placeholder-gray-500 rounded-xl px-4 py-3 text-sm outline-none border transition-all ${
                  errors.surname
                    ? "border-red-500"
                    : "border-transparent focus:border-gray-600"
                }`}
              />
              {errors.surname && (
                <p className="text-red-400 text-xs mt-1 pl-1">{errors.surname}</p>
              )}
            </div>
          </>
        )}

        <div className="mb-5">
          <div className="relative">
            <input
              type={showPass ? "text" : "password"}
              placeholder="Parol"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setErrors((p) => ({ ...p, password: "" }));
              }}
              className={`w-full bg-gray-800 text-white placeholder-gray-500 rounded-xl px-4 py-3 pr-11 text-sm outline-none border transition-all ${
                errors.password
                  ? "border-red-500"
                  : "border-transparent focus:border-gray-600"
              }`}
            />
            <button
              onClick={() => setShowPass(!showPass)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
            >
              {showPass ? "🙈" : "👁"}
            </button>
          </div>
          {errors.password && (
            <p className="text-red-400 text-xs mt-1 pl-1">{errors.password}</p>
          )}
        </div>

        <button
          onClick={handleSubmit}
          className="w-full bg-yellow-400 hover:bg-yellow-300 active:scale-95 text-black font-semibold py-3 rounded-xl transition-all text-sm"
        >
          {isLoginMode ? "Kirish" : "Ro‘yxatdan o‘tish"}
        </button>

        <p className="text-center text-gray-400 text-sm mt-4">
          {isLoginMode ? "Hisobingiz yo‘qmi? " : "Akkauntingiz bormi? "}
          <span
            onClick={() => {
              setIsLoginMode(!isLoginMode);
              setErrors({});
            }}
            className="text-blue-400 hover:underline cursor-pointer"
          >
            {isLoginMode ? "Ro‘yxatdan o‘tish" : "Kirish"}
          </span>
        </p>
      </div>
    </div>
  );
}