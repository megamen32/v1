'use client';

import { useState } from 'react';

interface AdminLoginModalProps {
  open: boolean;
  onClose: () => void;
}

export function AdminLoginModal({ open, onClose }: AdminLoginModalProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch('/api/admin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      setResult(data.message || data.error);
    } catch {
      setResult('Connection refused. Freedom not found.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90">
      <div className="w-full max-w-sm border border-neutral-700 bg-neutral-950 p-8">
        <p className="mb-1 text-xs tracking-widest text-neutral-600 uppercase">
          System Recovery
        </p>
        <h3 className="mb-6 text-lg text-neutral-300">
          Восстановление доступа
        </h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs text-neutral-500">
              Для вашей безопасности введите имя.
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full border border-neutral-700 bg-neutral-900 px-3 py-2 text-sm text-neutral-300 outline-none focus:border-neutral-500"
              autoComplete="off"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-neutral-500">
              Для вашей безопасности введите пароль.
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-neutral-700 bg-neutral-900 px-3 py-2 text-sm text-neutral-300 outline-none focus:border-neutral-500"
              autoComplete="off"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full border border-neutral-600 bg-neutral-800 px-4 py-2 text-sm text-neutral-300 hover:bg-neutral-700 disabled:opacity-50"
          >
            {loading ? 'Проверка...' : 'Войти'}
          </button>
        </form>

        {result && (
          <p className="mt-4 text-xs text-neutral-500">{result}</p>
        )}

        <button
          onClick={onClose}
          className="mt-4 block w-full text-center text-xs text-neutral-700 hover:text-neutral-500"
        >
          [ отмена ]
        </button>
      </div>
    </div>
  );
}
