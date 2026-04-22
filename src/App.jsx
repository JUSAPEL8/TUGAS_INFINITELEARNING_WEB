import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

const EVENT_NAME = "Pelatihan Data Science Intensif";
const MENTEE_WATERMARK = "Derryl - Suara Bumi";

const validatePassword = (value) => {
  const passwordRegex = /^(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;
  return (
    passwordRegex.test(value) ||
    "Password harus 8+ karakter, mengandung angka & simbol"
  );
};

function App() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: "onBlur",
  });

  useEffect(() => {
    if (!isSubmitted) return;

    const timer = setTimeout(() => {
      setIsSubmitted(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, [isSubmitted]);

  const onSubmit = (data) => {
    const payload = {
      mentee: MENTEE_WATERMARK,
      event: EVENT_NAME,
      submittedAt: new Date().toISOString(),
      data,
    };

    console.log("=== REGISTRASI EVENT BERHASIL ===");
    console.log(JSON.stringify(payload, null, 2));

    setIsSubmitted(true);
    reset();
  };

  const inputClass =
    "w-full rounded-xl border border-slate-600 bg-slate-900/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-400 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30";
  const labelClass = "mb-2 block text-sm font-semibold text-slate-200";
  const errorClass = "mt-2 text-sm text-rose-400";

  return (
    <div className="min-h-screen px-4 py-10 text-white">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_1.2fr]">
        <section className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur md:p-8">
          <div className="mb-6 inline-flex items-center rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-xs font-semibold tracking-widest text-cyan-300 uppercase">
            Event Registration
          </div>

          <h1 className="text-3xl font-black leading-tight md:text-4xl">
            {EVENT_NAME}
          </h1>

          <p className="mt-4 text-sm leading-7 text-slate-300 md:text-base">
            Daftar sekarang untuk mengikuti pelatihan intensif seputar data
            analysis, machine learning, dan visualisasi data dengan tampilan
            form modern berbasis React Hook Form + Tailwind CSS.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-4">
              <p className="text-xs uppercase tracking-widest text-cyan-300">
                Benefit
              </p>
              <p className="mt-2 text-sm text-slate-200">
                Materi intensif, mentoring, dan studi kasus data science.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-4">
              <p className="text-xs uppercase tracking-widest text-cyan-300">
                Ticket
              </p>
              <p className="mt-2 text-sm text-slate-200">
                Starter, Professional, dan VIP Mentoring.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-4">
              <p className="text-xs uppercase tracking-widest text-cyan-300">
                Extra Field
              </p>
              <p className="mt-2 text-sm text-slate-200">
                Peserta memilih fokus track belajar sesuai minat.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-4">
              <p className="text-xs uppercase tracking-widest text-cyan-300">
                Watermark
              </p>
              <p className="mt-2 text-sm text-slate-200">
                {MENTEE_WATERMARK}
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-cyan-400/15 bg-slate-950/70 p-6 shadow-2xl backdrop-blur md:p-8">
          {isSubmitted && (
            <div className="mb-6 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-4 text-sm font-medium text-emerald-300">
              Registrasi Berhasil, {MENTEE_WATERMARK}!
            </div>
          )}

          <div className="mb-6">
            <h2 className="text-2xl font-bold">Form Pendaftaran</h2>
            <p className="mt-2 text-sm text-slate-400">
              Lengkapi seluruh data dengan benar sebelum submit.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
            <div>
              <label className={labelClass}>Nama Lengkap</label>
              <input
                type="text"
                placeholder="Masukkan nama lengkap"
                className={inputClass}
                {...register("fullName", {
                  required: "Nama lengkap wajib diisi",
                })}
              />
              {errors.fullName && (
                <p className={errorClass}>{errors.fullName.message}</p>
              )}
            </div>

            <div>
              <label className={labelClass}>Username</label>
              <input
                type="text"
                placeholder="Minimal 6 karakter"
                className={inputClass}
                {...register("username", {
                  required: "Username wajib diisi",
                  minLength: {
                    value: 6,
                    message: "Username minimal 6 karakter",
                  },
                  maxLength: {
                    value: 20,
                    message: "Username maksimal 20 karakter",
                  },
                })}
              />
              {errors.username && (
                <p className={errorClass}>{errors.username.message}</p>
              )}
            </div>

            <div>
              <label className={labelClass}>Email</label>
              <input
                type="email"
                placeholder="contoh@email.com"
                className={inputClass}
                {...register("email", {
                  required: "Email wajib diisi",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Format email tidak valid",
                  },
                })}
              />
              {errors.email && (
                <p className={errorClass}>{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className={labelClass}>Password</label>
              <input
                type="password"
                placeholder="Minimal 8 karakter, angka, simbol"
                className={inputClass}
                {...register("password", {
                  required:
                    "Password harus 8+ karakter, mengandung angka & simbol",
                  validate: validatePassword,
                })}
              />
              {errors.password && (
                <p className={errorClass}>{errors.password.message}</p>
              )}
            </div>

            <div>
              <label className={labelClass}>Umur</label>
              <input
                type="number"
                placeholder="18 - 100"
                className={inputClass}
                {...register("age", {
                  required: "Peserta harus berusia antara 18-100 tahun",
                  setValueAs: (value) =>
                    value === "" ? undefined : Number(value),
                  validate: (value) =>
                    (value >= 18 && value <= 100) ||
                    "Peserta harus berusia antara 18-100 tahun",
                })}
              />
              {errors.age && <p className={errorClass}>{errors.age.message}</p>}
            </div>

            <div>
              <label className={labelClass}>Tipe Tiket</label>
              <select
                className={inputClass}
                defaultValue=""
                {...register("ticketType", {
                  required: "Anda harus memilih tipe tiket",
                })}
              >
                <option value="" disabled>
                  Pilih tipe tiket
                </option>
                <option value="Starter Pass">Starter Pass</option>
                <option value="Professional Bootcamp">
                  Professional Bootcamp
                </option>
                <option value="VIP Mentoring">VIP Mentoring</option>
              </select>
              {errors.ticketType && (
                <p className={errorClass}>{errors.ticketType.message}</p>
              )}
            </div>

            <div>
              <label className={labelClass}>Situs Web Pribadi / Portofolio</label>
              <input
                type="url"
                placeholder="https://portfolio-kamu.com"
                className={inputClass}
                {...register("websiteUrl", {
                  validate: (value) =>
                    !value ||
                    /^https?:\/\/[^\s$.?#].[^\s]*$/.test(value) ||
                    "Format URL tidak valid",
                })}
              />
              {errors.websiteUrl && (
                <p className={errorClass}>{errors.websiteUrl.message}</p>
              )}
            </div>

            <div>
              <label className={labelClass}>Fokus Track Belajar</label>
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  "Data Analysis",
                  "Machine Learning",
                  "Data Visualization",
                ].map((track) => (
                  <label
                    key={track}
                    className="flex cursor-pointer items-center gap-3 rounded-2xl border border-slate-700 bg-slate-900/60 px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-400/50"
                  >
                    <input
                      type="radio"
                      value={track}
                      className="accent-cyan-400"
                      {...register("customField", {
                        required: "Anda harus memilih fokus track belajar",
                      })}
                    />
                    <span>{track}</span>
                  </label>
                ))}
              </div>
              {errors.customField && (
                <p className={errorClass}>{errors.customField.message}</p>
              )}
            </div>

            <div className="rounded-2xl border border-slate-700 bg-slate-900/60 p-4">
              <label className="flex items-start gap-3 text-sm text-slate-200">
                <input
                  type="checkbox"
                  className="mt-1 accent-cyan-400"
                  {...register("agreeToTerms", {
                    required: "Anda harus menyetujui syarat dan ketentuan",
                  })}
                />
                <span>
                  Saya menyetujui syarat dan ketentuan peserta Pelatihan Data
                  Science Intensif.
                </span>
              </label>
              {errors.agreeToTerms && (
                <p className={errorClass}>{errors.agreeToTerms.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-2xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-5 py-3 text-sm font-bold text-slate-950 transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? "Mengirim..." : "Daftar Sekarang"}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}

export default App;