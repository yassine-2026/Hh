import Link from "next/link";
import { Code2, ArrowLeft, Trophy, Medal, Award } from "lucide-react";

const leaders = [
  { name: "أحمد محمد", points: 1250, lessons: 12, streak: 15 },
  { name: "سارة علي", points: 1100, lessons: 10, streak: 12 },
  { name: "خالد عبدالله", points: 980, lessons: 9, streak: 10 },
  { name: "نورة سعد", points: 850, lessons: 8, streak: 8 },
  { name: "فهد أحمد", points: 720, lessons: 7, streak: 6 },
  { name: "ليلى حسن", points: 650, lessons: 6, streak: 5 },
  { name: "عمر يوسف", points: 540, lessons: 5, streak: 4 },
  { name: "ريم فهد", points: 430, lessons: 4, streak: 3 },
];

export default function LeaderboardPage() {
  return (
    <div className="min-h-screen">
      <nav className="border-b border-slate-800 bg-slate-950/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <Code2 className="w-7 h-7 text-emerald-400" />
            <span>CodeMaster</span>
          </Link>
          <Link href="/" className="flex items-center gap-2 text-sm hover:text-emerald-400 transition">
            <ArrowLeft className="w-4 h-4" />
            <span>الرئيسية</span>
          </Link>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-4 py-16">
        <div className="text-center mb-14">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-amber-500/10 text-amber-400 mb-4">
            <Trophy className="w-8 h-8" />
          </div>
          <h1 className="text-4xl font-bold mb-4">المتصدرون</h1>
          <p className="text-slate-400">أفضل المتعلمين هذا الأسبوع</p>
        </div>

        <div className="space-y-3">
          {leaders.map((leader, index) => (
            <div
              key={index}
              className={`flex items-center gap-4 p-4 rounded-xl border transition ${
                index === 0
                  ? "bg-amber-500/5 border-amber-500/20"
                  : index === 1
                  ? "bg-slate-300/5 border-slate-400/20"
                  : index === 2
                  ? "bg-orange-500/5 border-orange-500/20"
                  : "bg-slate-900 border-slate-800"
              }`}
            >
              <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0">
                {index === 0 ? (
                  <Medal className="w-6 h-6 text-amber-400" />
                ) : index === 1 ? (
                  <Medal className="w-6 h-6 text-slate-300" />
                ) : index === 2 ? (
                  <Medal className="w-6 h-6 text-orange-400" />
                ) : (
                  <span className="text-slate-500">{index + 1}</span>
                )}
              </div>
              <div className="flex-1">
                <div className="font-bold">{leader.name}</div>
                <div className="text-xs text-slate-400 mt-0.5">
                  {leader.lessons} درس • {leader.streak} يوم متتالي
                </div>
              </div>
              <div className="text-left">
                <div className="font-bold text-emerald-400">{leader.points}</div>
                <div className="text-xs text-slate-500">نقطة</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
