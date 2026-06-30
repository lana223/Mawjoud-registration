
import { useState } from "react";
import { Link } from "react-router-dom";

export default function MawjoudLanding() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div
      className="w-full min-h-screen flex flex-col text-white bg-cover bg-center"
      style={{ backgroundImage: "url('/images/BG2.jpeg')" }}
    >
      {/* Navbar */}
      <header className="flex justify-between items-center px-4 sm:px-6 py-4 relative z-50">
        {/* Logo */}
        <div className="flex items-center gap-2 text-xl font-bold">
          <img
            src="/images/Logo.svg"
            alt="logo"
            className="w-10 sm:w-12 h-10 sm:h-12"
          />
          <p className="text-xl sm:text-2xl">Mawjoud</p>
        </div>

        {/* Desktop Buttons */}
        <div className="hidden md:flex gap-2">
          <Link to="/register">
            <button className="px-5 py-2 rounded-xl bg-[#143465] shadow-lg hover:scale-105 transition">
              انشاء حساب
            </button>
          </Link>

          <button className="px-5 py-2 rounded-xl bg-[#143465] shadow-lg hover:scale-105 transition">
            تسجيل الدخول
          </button>
        </div>

        {/* Hamburger */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setMenuOpen(true)}
        >
          ☰
        </button>
      </header>

      {/* Overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-72 bg-white text-black z-50 shadow-xl transform transition-transform duration-300
        ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Drawer Header */}
        <div className="flex justify-between items-center p-4 border-b">
          <p className="font-bold text-lg">القائمة</p>

          <button onClick={() => setMenuOpen(false)} className="text-2xl">
            ✕
          </button>
        </div>

        {/* Drawer Buttons */}
        <div className="flex flex-col gap-3 p-4">
          <Link to="/register" onClick={() => setMenuOpen(false)}>
            <button className="w-full py-3 rounded-lg bg-[#143465] text-white hover:opacity-90 transition">
              انشاء حساب
            </button>
          </Link>

          <button
            onClick={() => setMenuOpen(false)}
            className="w-full py-3 rounded-lg bg-gray-200 hover:bg-gray-300 transition"
          >
            تسجيل الدخول
          </button>
        </div>
      </div>

      {/* Content */}
      <main className="flex flex-1 flex-col gap-10 sm:gap-16 items-center justify-center text-center px-4 sm:px-6">
        {/* Hero Section */}
        <div className="flex flex-col gap-4 sm:gap-6 items-center justify-center">
          <p className="text-2xl sm:text-3xl md:text-4xl font-medium text-center">
            أهلا بك في
          </p>

          <img
            src="/images/موجودد.png"
            alt="logo"
            className="w-[180px] sm:w-[220px] md:w-[240px] h-auto"
          />
        </div>

        {/* Offer Section */}
        <div className="flex flex-col gap-6 sm:gap-8 items-center justify-center mt-6 sm:mt-10 mb-4">
          <p className="text-xl sm:text-xl md:text-3xl font-bold text-white max-w-3xl md:max-w-5xl leading-loose sm:leading-relaxed md:leading-loose mb-6 sm:mb-4 md:mb-2">
            سجّل عبر دعوة صديقك، واحصل على رصيد بقيمة
            <span className="font-black text-2xl sm:text-3xl md:text-4xl text-[#DFF800]">
              {" "}
              250 ل.س
            </span>{" "}
            بعد طلبك الأول
          </p>

          {/* Download Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-center">
            {[
              "./images/direct.svg",
              "./images/google.svg",
              "./images/appstore.svg",
            ].map((img, i) => (
              <a
                key={i}
                href="#"
                className="flex items-center justify-center w-[220px] sm:w-[240px] md:w-[260px] h-[70px] sm:h-[76px] hover:scale-105 transition"
              >
                <img src={img} className="w-full object-contain" />
              </a>
            ))}
          </div>
        </div>

        {/* Sign Up Section */}
        <section className="w-full flex flex-col items-center justify-center py-6 sm:py-8 px-4 sm:px-6">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4 text-center">
            ما عندك حساب؟
          </h2>

          <p className="text-white/70 text-sm sm:text-base text-center mb-5 sm:mb-6">
            أنشئ حساب جديد واستمتع بالخدمات فوراً
          </p>

          <Link to="/register" className="w-full sm:w-auto">
            <button className="w-full sm:w-auto px-6 sm:px-8 py-3 rounded-xl bg-[#DFF800] text-[#122F59] font-bold shadow-lg hover:scale-105 transition">
              إنشاء حساب جديد
            </button>
          </Link>

          <p className="text-xs sm:text-sm text-white/60 mt-4 text-center">
            أو يمكنك{" "}
            <span className="underline cursor-pointer text-white font-semibold">
              تسجيل الدخول
            </span>
          </p>
        </section>
      </main>
    </div>
  );
}