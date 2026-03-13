import ResourceDownload from "@/components/ResourceDownload";

export default function ResourcesPage() {
  return (
    <main className="min-h-screen bg-slate-50 relative flex items-center justify-center py-24 overflow-hidden">
      {/* Background Shapes */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-100/40 rounded-full blur-[100px] pointer-events-none -translate-y-1/3 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent-100/40 rounded-full blur-[100px] pointer-events-none translate-y-1/2 -translate-x-1/4" />

      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center">
        <ResourceDownload />
      </div>
    </main>
  );
}
