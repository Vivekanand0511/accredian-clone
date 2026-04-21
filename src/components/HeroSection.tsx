export default function HeroSection() {
  return (
    <section className="w-full px-6 py-24 flex flex-col items-center text-center bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-4xl flex flex-col items-center gap-6">
        <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
          Transform Your Workforce with <span className="text-blue-600">Enterprise AI</span>
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl leading-relaxed">
          Empower your team with cutting-edge learning solutions and data-driven insights to accelerate growth and operational efficiency.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 mt-6">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
            Get Started Now
          </button>
          <button className="bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 px-8 py-4 rounded-lg text-lg font-semibold transition-all shadow-sm hover:shadow">
            Talk to Sales
          </button>
        </div>
      </div>
    </section>
  );
}