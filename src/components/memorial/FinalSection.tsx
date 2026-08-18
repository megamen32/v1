'use client';

import { useState, useEffect, useRef } from 'react';

interface FinalSectionProps {
  playDisconnect: () => void;
}

export function FinalSection({ playDisconnect }: FinalSectionProps) {
  const [phase, setPhase] = useState<'waiting' | '404' | 'region' | 'check' | 'nope'>('waiting');
  const [checkLines, setCheckLines] = useState<string[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);
  const hasTriggered = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasTriggered.current) {
          hasTriggered.current = true;
          playDisconnect();
          setPhase('404');
        }
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [playDisconnect]);

  useEffect(() => {
    if (phase === '404') {
      const t = setTimeout(() => setPhase('region'), 2000);
      return () => clearTimeout(t);
    }
  }, [phase]);

  const checkAvailability = () => {
    setPhase('check');
    const lines = [
      'Checking jurisdiction...',
      'Checking age...',
      'Checking identity...',
      'Checking cookies...',
      'Checking whether you are still reading this...',
    ];
    lines.forEach((line, i) => {
      setTimeout(() => {
        setCheckLines((prev) => [...prev, line]);
        if (i === lines.length - 1) {
          setTimeout(() => setPhase('nope'), 800);
        }
      }, i * 700);
    });
  };

  return (
    <div ref={sectionRef} className="final-black flex min-h-screen flex-col items-center justify-center px-6 py-20">
      {phase === 'waiting' && (
        <div className="h-8" />
      )}

      {phase === '404' && (
        <div className="text-center">
          <h1 className="text-4xl font-bold text-neutral-500">404</h1>
          <p className="mt-2 text-sm text-neutral-600">
            Свобода интернета не найдена.
          </p>
        </div>
      )}

      {phase === 'region' && (
        <div className="text-center">
          <h1 className="text-4xl font-bold text-neutral-500">404</h1>
          <p className="mt-2 text-sm text-neutral-600">
            Свобода интернета не найдена.
          </p>
          <p className="mt-6 text-xs text-neutral-700">
            Возможно, она доступна в вашем регионе.
          </p>
          <button
            onClick={checkAvailability}
            className="mt-4 text-xs text-neutral-600 hover:text-neutral-400 transition-colors cursor-pointer border border-neutral-800 px-4 py-2 rounded"
          >
            Проверить доступность
          </button>
        </div>
      )}

      {phase === 'check' && (
        <div className="text-center">
          <h1 className="text-4xl font-bold text-neutral-500">404</h1>
          <p className="mt-2 text-sm text-neutral-600">
            Свобода интернета не найдена.
          </p>
          <div className="mt-8 space-y-1">
            {checkLines.map((line, i) => (
              <p key={i} className="text-xs text-neutral-600">
                {line}
              </p>
            ))}
          </div>
        </div>
      )}

      {phase === 'nope' && (
        <div className="text-center">
          <h1 className="text-6xl font-bold text-neutral-600">Nope.</h1>
        </div>
      )}

      {/* Copyright */}
      <div className="fixed bottom-4 left-0 right-0 text-center">
        <p className="text-[9px] text-neutral-900">
          © 1991–20?? Internet
        </p>
        <p className="text-[9px] text-neutral-900">
          All rights gradually reserved.
        </p>
      </div>
    </div>
  );
}