import Link from "next/link";
import { Code2, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-slate-800 text-emerald-400 mb-6">
          <Code2 className="w-10 h-10" />
        </div>
        <h1 className="text-6xl font-extrabold mb-4">404</h1>
        <p className="text-xl text-slate-400 mb-8">الصفحة التي تبحث عنها غير موجودة</p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold rounded-xl transition"
        >
          <Home className="w-5 h-5" />
          العودة للرئيسية
        </Link>
      </div>
    </div>
  );
}
