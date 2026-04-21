import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full flex items-center justify-between px-8 py-4 bg-white/90 backdrop-blur-md border-b border-gray-200">
      <div className="flex items-center gap-2">
        <span className="text-2xl font-extrabold text-slate-900 tracking-tight">Accredian</span>
        <span className="text-xs font-bold text-slate-500 mt-1 uppercase tracking-widest">Enterprise</span>
      </div>
      <div className="hidden md:flex gap-8 items-center font-medium text-slate-600">
        <a href="#features" className="hover:text-blue-600 transition-colors cursor-pointer">Features</a>
        <a href="#testimonials" className="hover:text-blue-600 transition-colors cursor-pointer">Testimonials</a>
        <a href="#contact" className="hover:text-blue-600 transition-colors cursor-pointer">Contact</a>
      </div>
      <div className="flex gap-4 items-center">
        <button className="text-slate-900 font-semibold hover:text-blue-600 transition-colors">Log In</button>
        <a href="#contact" className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-semibold transition-colors shadow-sm cursor-pointer">
          Book a Demo
        </a>
      </div>
    </nav>
  );
}