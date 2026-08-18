'use client';

import { useState, useEffect, useCallback } from 'react';
import { RunningGag } from './RunningGag';

export function HeroSection({ soundToggle }: { soundToggle: { on: boolean; toggle: () => void } }) {
  const [phase, setPhase] = useState<'intro' | 'reading' | 'progress' | 'error' | 'ok'>('intro');
  const [progress, setProgress] = useState(0);
  const [progressLabel, setProgressLabel] = useState('Восстановление свободы...');

  const startReading = useCallback(() => {
    setPhase('reading');
    // After a delay, show the progress
    setTimeout(() => setPhase('progress'), 100);
  }, []);

  useEffect(() => {
    if (phase !== 'progress') return;

    const steps: [number, string, number][] = [
      [600, 'Восстановление свободы...', 12],
      [1200, 'Восстановление свободы...', 37],
      [1800, 'Восстановление свободы...', 68],
      [2800, 'Проверка возраста...', 71],
    ];

    const timers = steps.map(([delay, label, val]) =>
      setTimeout(() => {
        setProgressLabel(label);
        setProgress(val);
      }, delay)
    );

    const errorTimer = setTimeout(() => {
      setPhase('error');
    }, 3800);

    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(errorTimer);
    };
  }, [phase]);

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-6 py-20">
      {/* Sound toggle */}
      <button
        onClick={soundToggle.toggle}
        className="absolute right-4 top-4 z-10 text-xs text-neutral-700 hover:text-neutral-500 transition-colors"
        title={soundToggle.on ? 'Выключить звук' : 'Включить звук'}
      >
        {soundToggle.on ? '🔇' : '🔇'}
        <span className="ml-1">{soundToggle.on ? 'on' : 'off'}</span>
      </button>

      {phase === 'intro' && (
        <div className="max-w-2xl text-center">
          <h1 className="mb-4 text-3xl font-light tracking-wide text-neutral-200 sm:text-5xl">
            Здесь когда-то был интернет.
          </h1>
          <p className="mb-12 text-sm tracking-[0.3em] text-neutral-600">
            1991 — 20??
          </p>

          <blockquote className="mb-8 text-left text-sm leading-relaxed text-neutral-500">
            Человечество создало глобальную сеть, чтобы люди могли обмениваться информацией, проложила вокруг всей земли
            многокилометровые кабели, запустила в космос спутники, и как только наконец почти все оказались подключены…
          </blockquote>

          <button
            onClick={startReading}
            className="text-xs tracking-widest text-neutral-600 hover:text-neutral-400 transition-colors cursor-pointer"
          >
            Нажмите, чтобы читать дальше ↓
          </button>
        </div>
      )}

      {phase === 'reading' && (
        <div className="max-w-2xl text-center">
          <blockquote className="mb-8 text-left text-sm leading-relaxed text-neutral-500">
            …Над построенными дорогами начали строить стены.
          </blockquote>
        </div>
      )}

      {phase === 'progress' && (
        <div className="max-w-md text-center">
          <p className="mb-4 text-xs tracking-widest text-neutral-500">
            {progressLabel}
          </p>
          <div className="h-1 w-full overflow-hidden rounded-full bg-neutral-800">
            <div
              className="h-full rounded-full bg-neutral-600 transition-all duration-700"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-neutral-700">{progress}%</p>
        </div>
      )}

      {phase === 'error' && (
        <div className="max-w-lg text-center">
          <p className="mb-8 text-lg text-neutral-400">Ошибка.</p>

          <div className="space-y-3 text-left text-xs text-neutral-600">
            <p>Для продолжения подтвердите, что вы человек, разрешив уведомления.</p>
            <p>Для продолжения подтвердите, что вы взрослый, закрыв эту страницу <span className="text-neutral-800">(без обновления не продолжать)</span>.</p>
            <p>Для продолжения подтвердите, что гражданин правильной страны.</p>
            <p>Для продолжения подтвердите, что согласны с тем, что мы будем следить за вами на каждом сайте, независимо от вашего браузера, с помощью fingerprint.js. Пожалуйста, откройте эту же страницу в режиме инкогнито <span className="text-neutral-800">(если отпечаток совпадает — продолжаем, не пускаем дальше)</span>.</p>
          </div>

          <button
            onClick={() => setPhase('ok')}
            className="mt-10 text-xs tracking-widest text-neutral-600 hover:text-neutral-400 transition-colors cursor-pointer"
          >
            [ ладно ]
          </button>
        </div>
      )}

      {phase === 'ok' && (
        <div className="flex min-h-screen flex-col items-center justify-center">
          <div className="max-w-2xl text-center">
            <RunningGag index={0} />
          </div>
          <div className="absolute bottom-8 animate-bounce">
            <p className="text-xs text-neutral-700">↓</p>
          </div>
        </div>
      )}
    </section>
  );
}
