import QuizComponent from "@/components/QuizComponent";

export default function QuizPage() {
  return (
    <main className="min-h-screen bg-slate-50 relative flex items-center justify-center py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-100/50 rounded-full blur-[100px] pointer-events-none -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent-100/50 rounded-full blur-[100px] pointer-events-none translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-6 max-w-4xl relative z-10 flex flex-col items-center">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight">
            Quick English <span className="gradient-text">Confidence Check</span>
          </h1>
          <p className="text-lg text-slate-600">
            Answer these 5 quick questions to see your current English speaking level.
          </p>
        </div>
        
        <QuizComponent />
      </div>
    </main>
  );
}
