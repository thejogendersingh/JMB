export function NotFoundPage() {
  return (
    <div className="min-h-screen w-full bg-[#000000] text-white flex items-center justify-center px-4 font-sans">
      <div className="flex items-center gap-4 text-sm sm:text-base">
        <span className="text-xl sm:text-2xl font-medium tracking-tight border-r border-white/25 pr-4 py-1">
          404
        </span>
        <span className="text-white/80 font-normal">
          This page could not be found.
        </span>
      </div>
    </div>
  );
}
