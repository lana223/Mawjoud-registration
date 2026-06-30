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
      className="min-h-screen flex items-center justify-center px-6 py-10 bg-cover bg-center relative"
      style={{ backgroundImage: "url('/images/BG2.jpeg')" }}
    >
      {/* overlay */}
      <div className="absolute inset-0 bg-black/60" />
      {/* logo */}
      <div className="flex flex-col">
        <div className="flex justify-center mb-8">
          <img src="/images/موجودد.png" alt="logo" className="w-[240px] h-14" />
        </div>
        {/* card */}
        <div className="relative w-full max-w-lg backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-2xl p-8 text-white">
          <h1 className="text-3xl font-bold text-center">إنشاء حساب</h1>

          <p className="text-center text-white/70 mt-2 mb-8">
            الرجاء تعبئة المعلومات التالية
          </p>

          <form dir="rtl" onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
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
