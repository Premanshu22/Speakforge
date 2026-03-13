import { Suspense } from "react";
import QuizResult from "@/components/QuizResult";
import { Loader2 } from "lucide-react";

export default function ResultPage() {
  return (
    <main className="min-h-screen bg-slate-50 relative flex items-center justify-center py-24 overflow-hidden">
      {/* Background Shapes */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-200/30 rounded-full blur-[120px] pointer-events-none -translate-y-1/3 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-200/30 rounded-full blur-[100px] pointer-events-none translate-y-1/2 -translate-x-1/4" />

      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center">
        <Suspense fallback={<div className="flex items-center gap-2 font-medium text-slate-500"><Loader2 className="animate-spin w-8 h-8 text-primary-500" /> Loading results...</div>}>
          <QuizResult />
        </Suspense>
      </div>
    </main>
  );
}
