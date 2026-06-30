import React from "react";
import { Link } from "react-router-dom";

export default function MawjoudLanding() {
  return (
    <div
      className=" w-full  min-h-screen bg-gradient-to-br flex flex-col text-white"
      style={{ backgroundImage: "url('/images/BG2.jpeg')" }}
    >
      {/* Navbar */}
      <header className="flex justify-between items-center px-6 py-4">
        <div className="flex items-center gap-2 text-xl font-bold">
          <img src="/images/Logo.svg" alt="logo" className="w-12 h-12" />
          <p className="text-white font-bold text-2xl">Mawjoud</p>
        </div>
        <div className="flex flex-row gap-2 items-center justify-center ">
          <Link to="/register">
            <button className="px-5 py-2 rounded-xl bg-[#143465] text-white font-medium shadow-lg hover:shadow-xl hover:scale-105 transition">
              انشاء حساب{" "}
            </button>
          </Link>
          <button className="px-5 py-2 rounded-xl bg-[#143465] text-white font-medium shadow-lg hover:shadow-xl hover:scale-105 transition">
            تسجيل الدخول
          </button>
          
        </div>
      </header>

      {/* Content */}
      <main className="flex flex-1 flex-col gap-16 items-center justify-center text-center px-6 ">
        <div className="flex flex-col gap-6 items-center justify-center">
          <p className="text-4xl md:text-4xl font-md text-center ">
            أهلا بك في
          </p>
          <img src="/images/موجودد.png" alt="logo" className="w-[240px] h-14" />
        </div>

        <div className="flex flex-col gap-8 items-center justify-center mt-12 mb-4">
          <p className="text-3xl  font-bold text-white max-w-5xl  leading-relaxed ">
            سجّل عبر دعوة صديقك، واحصل على رصيد بقيمة
            <span className="font-black text-4xl text-[#DFF800]">
              {" "}
              250 ل.س
            </span>{" "}
            بعد طلبك الأول
          </p>
          {/* Download Buttons */}
          <div className="flex flex-col sm:flex-row ">
            <a
              href="#"
              className="flex items-center justify-center w-[260px] h-[76px] px-2 py-3 rounded-xl hover:scale-105 transition"
            >
              <img
                src="./images/direct.svg"
                className="w-full  object-contain"
                alt="Direct Download"
              />
            </a>

            <a
              href="#"
              className="flex items-center justify-center w-[260px] h-[76px] px-2 py-3 rounded-xl hover:scale-105 transition"
            >
              <img
                src="./images/google.svg"
                className="w-full  object-contain"
                alt="Google Play"
              />
            </a>

            <a
              href="#"
              className="flex items-center justify-center w-[260px] h-[76px] px-2 py-3 rounded-xl hover:scale-105 transition"
            >
              <img
                src="./images/appstore.svg"
                className="w-full  object-contain"
                alt="App Store"
              />
            </a>
          </div>
        </div>

        {/* Mobile login hint */}
        {/* Sign Up Section */}
        <section className="w-full flex flex-col items-center justify-center py-8 px-6 ">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-center">
            ما عندك حساب؟
          </h2>

          <p className="text-white/70 text-center mb-6">
            أنشئ حساب جديد واستمتع بالخدمات فوراً
          </p>
<Link to="/register">
          <button className="px-8 py-3 rounded-xl bg-[#DFF800] text-[#122F59] font-bold shadow-lg hover:scale-105 transition">
            إنشاء حساب جديد
          </button>
</Link>
          <p className="text-sm text-white/60 mt-4">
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
