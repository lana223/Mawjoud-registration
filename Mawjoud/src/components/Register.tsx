

import { useState } from "react";

function Register() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert("كلمات المرور غير متطابقة");
      return;
    }

    console.log(form);
    alert("تم إنشاء الحساب بنجاح");
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 py-10 bg-cover bg-center relative"
      style={{ backgroundImage: "url('/images/BG2.jpeg')" }}
    >
      {/* overlay */}
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative flex flex-col w-full max-w-md sm:max-w-lg">

        {/* logo */}
        <div className="flex justify-center mb-6 sm:mb-8">
          <img
            src="/images/موجودد.png"
            alt="logo"
            className="w-[180px] sm:w-[220px] md:w-[240px] h-auto"
          />
        </div>

        {/* card */}
        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-2xl p-5 sm:p-8 text-white">

          <h1 className="text-2xl sm:text-3xl font-bold text-center">
            إنشاء حساب
          </h1>

          <p className="text-center text-white/70 mt-2 mb-6 sm:mb-8 text-sm sm:text-base">
            الرجاء تعبئة المعلومات التالية
          </p>

          <form dir="rtl" onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">

            {/* first + last name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block mb-2 text-sm text-white/80 text-right">
                  الاسم الأول
                </label>

                <input
                  type="text"
                  name="firstName"
                  value={form.firstName}
                  onChange={handleChange}
                  placeholder="محمد"
                  className="w-full text-right rounded-lg bg-white/10 border border-white/20 p-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  required
                />
              </div>

              <div>
                <label className="block mb-2 text-sm text-white/80 text-right">
                  الاسم الأخير
                </label>

                <input
                  type="text"
                  name="lastName"
                  value={form.lastName}
                  onChange={handleChange}
                  placeholder="أحمد"
                  className="w-full text-right rounded-lg bg-white/10 border border-white/20 p-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  required
                />
              </div>
            </div>

            {/* phone */}
            <div>
              <label className="block mb-2 text-sm text-white/80 text-right">
                رقم الهاتف
              </label>

              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+963"
                className="w-full text-right rounded-lg bg-white/10 border border-white/20 p-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400"
                required
              />
            </div>

            {/* email */}
            <div>
              <label className="block mb-2 text-sm text-white/80 text-right">
                البريد الإلكتروني
              </label>

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="example@gmail.com"
                className="w-full text-right rounded-lg bg-white/10 border border-white/20 p-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400"
                required
              />
            </div>

            {/* password */}
            <div>
              <label className="block mb-2 text-sm text-white/80 text-right">
                كلمة المرور
              </label>

              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="********"
                className="w-full text-right rounded-lg bg-white/10 border border-white/20 p-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400"
                required
              />
            </div>

            {/* confirm password */}
            <div>
              <label className="block mb-2 text-sm text-white/80 text-right">
                تأكيد كلمة المرور
              </label>

              <input
                type="password"
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="********"
                className="w-full text-right rounded-lg bg-white/10 border border-white/20 p-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400"
                required
              />
            </div>

            {/* button */}
            <button
              type="submit"
              className="w-full bg-[#FB58A7] hover:bg-[#0f2444] text-white py-3 rounded-lg font-semibold transition"
            >
              إنشاء الحساب
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;
