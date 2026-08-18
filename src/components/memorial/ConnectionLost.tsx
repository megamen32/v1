'use client';

import { useEffect, useState } from 'react';

export function ConnectionLost() {
  const [visible, setVisible] = useState(false);
  const [key, setKey] = useState(0);

  useEffect(() => {
    const show = () => {
      setKey((k) => k + 1);
      setVisible(true);
      setTimeout(() => setVisible(false), 3000);
    };

    // Show first one after 15s, then every 30-60s
    const initial = setTimeout(show, 15000);
    const interval = setInterval(
      () => show(),
      30000 + Math.random() * 30000
    );

    return () => {
      clearTimeout(initial);
      clearInterval(interval);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      key={key}
      className="connection-lost-anim fixed inset-0 z-50 flex items-center justify-center bg-black/95"
    >
      <p className="text-sm tracking-widest text-neutral-500 select-none">
        Соединение потеряно. Восстановлению не подлежит.
      </p>
    </div>
  );
}
