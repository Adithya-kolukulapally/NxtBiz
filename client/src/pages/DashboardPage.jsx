import { useQuery } from '@tanstack/react-query';
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { api } from '../lib/api.js';

const fallback = {
  metrics: { customers: 0, emails: 0, openTickets: 0, revenue: 0, healthScore: 0 },
  healthFactors: {}
};

export function DashboardPage() {
  const { data = fallback, isLoading, isError } = useQuery({
    queryKey: ['dashboard'],
    queryFn: async () => {
      const response = await api.get('/api/dashboard');
      return response.data;
    }
  });

  const factorData = Object.entries(data.healthFactors || {}).map(([name, value]) => ({ name, value }));

  return (
    <section className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold">Executive Dashboard</h1>
        <p className="text-sm text-slate-500">Revenue, health, activity, and execution history for NxtBiz operations.</p>
      </div>
      {isError && <div className="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-700">Dashboard data could not be loaded.</div>}
      <div className="grid gap-3 md:grid-cols-5">
        {Object.entries(data.metrics).map(([key, value]) => (
          <article key={key} className="rounded border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="text-xs uppercase text-slate-500">{key.replace(/([A-Z])/g, ' $1')}</div>
            <div className="mt-2 text-2xl font-semibold">{isLoading ? '-' : value}</div>
          </article>
        ))}
      </div>
      <div className="rounded border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-4 text-base font-semibold">Business Health Factors</h2>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={factorData}>
              <XAxis dataKey="name" hide />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#059669" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}
