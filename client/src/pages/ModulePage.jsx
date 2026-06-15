export function ModulePage({ title }) {
  return (
    <section className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold">{title}</h1>
        <p className="text-sm text-slate-500">Phase 1 route foundation. Domain workflows will be implemented in the next phases.</p>
      </div>
      <div className="rounded border border-slate-200 bg-white p-4 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
        This NxtBiz module is registered behind authentication and ready for API integration.
      </div>
    </section>
  );
}
