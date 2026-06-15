import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuthStore } from '../store/authStore.js';

export function AuthPage({ mode }) {
  const navigate = useNavigate();
  const isRegister = mode === 'register';
  const { login, register } = useAuthStore();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);

    try {
      if (isRegister) {
        await register(form.name, form.email, form.password);
      } else {
        await login(form.email, form.password);
      }
      navigate('/');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Authentication failed');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-slate-100 px-4">
      <section className="w-full max-w-md rounded border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-6">
          <div className="text-2xl font-semibold">NxtBiz</div>
          <div className="text-sm text-slate-500">{isRegister ? 'Create an operator account' : 'Sign in to operations'}</div>
        </div>
        <form className="space-y-4" onSubmit={handleSubmit}>
          {isRegister && (
            <label className="block text-sm">
              <span className="mb-1 block font-medium">Name</span>
              <input
                className="w-full rounded border border-slate-300 px-3 py-2"
                value={form.name}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
                required
              />
            </label>
          )}
          <label className="block text-sm">
            <span className="mb-1 block font-medium">Email</span>
            <input
              className="w-full rounded border border-slate-300 px-3 py-2"
              type="email"
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
              required
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block font-medium">Password</span>
            <input
              className="w-full rounded border border-slate-300 px-3 py-2"
              type="password"
              value={form.password}
              onChange={(event) => setForm({ ...form, password: event.target.value })}
              minLength={8}
              required
            />
          </label>
          <button
            className="w-full rounded bg-emerald-600 px-4 py-2 font-medium text-white hover:bg-emerald-700 disabled:opacity-60"
            disabled={submitting}
          >
            {submitting ? 'Working...' : isRegister ? 'Register' : 'Log in'}
          </button>
        </form>
        <div className="mt-4 text-sm text-slate-500">
          {isRegister ? (
            <Link className="text-emerald-700" to="/login">Already have an account?</Link>
          ) : (
            <Link className="text-emerald-700" to="/register">Need an account?</Link>
          )}
        </div>
      </section>
    </main>
  );
}
