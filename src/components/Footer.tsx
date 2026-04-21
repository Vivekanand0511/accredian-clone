import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-slate-900 text-white py-12 px-8">
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 mb-8">
        <div>
          <h3 className="text-xl font-bold mb-4">Accredian Enterprise</h3>
          <p className="text-slate-400 text-sm">Empowering organizations with data-driven AI learning solutions.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Products</h4>
          <div className="flex flex-col gap-2 text-slate-400 text-sm">
            <Link href="#" className="hover:text-white">Learning Hub</Link>
            <Link href="#" className="hover:text-white">Analytics Dashboard</Link>
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Company</h4>
          <div className="flex flex-col gap-2 text-slate-400 text-sm">
            <Link href="#" className="hover:text-white">About Us</Link>
            <Link href="#" className="hover:text-white">Careers</Link>
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Legal</h4>
          <div className="flex flex-col gap-2 text-slate-400 text-sm">
            <Link href="#" className="hover:text-white">Privacy Policy</Link>
            <Link href="#" className="hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
        © {new Date().getFullYear()} Accredian. All rights reserved.
      </div>
    </footer>
  );
}