'use client';

import { useEffect } from 'react';

export function ConsoleLogs() {
  useEffect(() => {
    const messages = [
      ['%cInternet freedom loaded.', 'color: #00ff00'],
      ['%cInternet freedom deprecated.', 'color: #ffaa00'],
      ['%cInternet freedom removed in version 2025.12.', 'color: #ff4444'],
      ['%cSee migration guide: /terms-and-conditions', 'color: #666'],
    ];

    messages.forEach((msg, i) => {
      setTimeout(() => {
        console.log(msg[0], msg[1] || '');
      }, i * 800);
    });
  }, []);

  return null;
}
