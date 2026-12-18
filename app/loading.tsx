export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-white">
      <div className="flex flex-col items-center gap-3">
        <div className="h-9 w-9 animate-spin rounded-full border-4 border-teal-100 border-t-teal-600" />
        <p className="text-sm font-medium text-slate-600">
          Loading Aurelia Dental Studio...
        </p>
      </div>
    </div>
  );
}
