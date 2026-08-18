'use client';

import { useState, useEffect, useCallback, useRef } from 'react';

export function UiGarbageWall() {
  const [step, setStep] = useState(-1); // -1 = waiting to enter
  const [visible, setVisible] = useState(false);
  const wallRef = useRef<HTMLDivElement>(null);

  // Detect when user scrolls into this section
  useEffect(() => {
    const el = wallRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && step === -1) {
          setVisible(true);
          // Lock scroll
          document.body.style.overflow = 'hidden';
          document.documentElement.style.overflow = 'hidden';
          setStep(0);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [step]);

  const advance = useCallback((to: number) => {
    setStep(to);
  }, []);

  // When step >= 9, unlock scroll
  useEffect(() => {
    if (step >= 9) {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }
  }, [step]);

  // Cleanup
  useEffect(() => {
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, []);

  // Step content renderers
  const renderStep = () => {
    switch (step) {
      case 0:
        return <StepCookie onAccept={() => advance(1)} />;
      case 1:
        return <StepCaptcha onVerify={() => advance(2)} />;
      case 2:
        return <StepAge onChoice={(ok) => { if (ok) advance(3); }} />;
      case 3:
        return <StepAccount onSubmit={() => advance(4)} />;
      case 4:
        return <StepNotifications onChoice={() => advance(5)} />;
      case 5:
        return <StepOpenApp onChoice={() => advance(6)} />;
      case 6:
        return <StepSubscription onChoose={() => advance(7)} />;
      case 7:
        return <StepPrivacy onSave={() => advance(8)} />;
      case 8:
        return <StepFinalCaptcha onVerify={() => advance(9)} />;
      default:
        return null;
    }
  };

  // Completed state
  if (step >= 9) {
    return (
      <div ref={wallRef} className="flex min-h-screen items-center justify-center px-6 py-20">
        <div className="text-center">
          <h2 className="mb-4 text-lg text-neutral-300">Спасибо.</h2>
          <p className="mb-2 text-xs text-neutral-500">
            Контент, который вы хотели посмотреть:
          </p>
          <p className="text-2xl font-bold text-neutral-400">404</p>
          <p className="mt-2 text-sm text-neutral-600">
            Свобода интернета не найдена.
          </p>
        </div>
      </div>
    );
  }

  // Before entering the wall, show a normal scrollable section
  if (step === -1) {
    return (
      <div ref={wallRef} className="flex min-h-screen items-center justify-center px-6 py-20">
        <div className="w-full max-w-sm rounded border border-neutral-800 bg-neutral-950 p-8 text-center">
          <p className="mb-4 text-xs text-neutral-500">
            Для просмотра контента пройдите проверку.
          </p>
          <p className="text-[10px] text-neutral-700">
            Для вашей безопасности.
          </p>
        </div>
      </div>
    );
  }

  // Active step - full screen overlay
  return (
    <div
      className={`fixed inset-0 z-40 flex items-center justify-center bg-[#0a0a0a] px-6 transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="w-full max-w-sm rounded border border-neutral-800 bg-neutral-950 p-8">
        <p className="mb-4 text-[9px] text-neutral-700">
          Шаг {step + 1} из 9
        </p>
        <div key={step} className="animate-[fadeIn_0.3s_ease-in]">
          {renderStep()}
        </div>
      </div>
    </div>
  );
}

/* ─── Individual step components ─── */

function StepCookie({ onAccept }: { onAccept: () => void }) {
  return (
    <div className="space-y-3">
      <p className="text-xs text-neutral-400">🍪 Мы используем cookies</p>
      <p className="text-[10px] text-neutral-600">
        Этот сайт и 847 партнёров используют cookies, fingerprinting, canvas tracking, WebGL fingerprinting,
        font enumeration и 47 других технологий, чтобы понять, кто вы.
      </p>
      <div className="flex gap-2">
        <button
          onClick={onAccept}
          className="rounded bg-neutral-800 px-4 py-1.5 text-xs text-neutral-300 hover:bg-neutral-700"
        >
          Accept all
        </button>
        <button className="rounded border border-neutral-700 px-4 py-1.5 text-[10px] text-neutral-500 hover:text-neutral-300">
          Manage
        </button>
      </div>
    </div>
  );
}

function StepCaptcha({ onVerify }: { onVerify: () => void }) {
  return (
    <div className="space-y-3">
      <p className="text-xs text-neutral-400">Подтвердите, что вы не робот</p>
      <div className="flex h-20 w-full items-center justify-center rounded border-2 border-dashed border-neutral-600">
        <span className="text-3xl">🤖</span>
        <span className="ml-2 text-neutral-500">= Вы?</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="h-3 w-3 rounded border border-neutral-500" />
        <span className="text-[10px] text-neutral-500">Я не робот</span>
      </div>
      <button
        onClick={onVerify}
        className="w-full rounded bg-neutral-800 px-4 py-1.5 text-xs text-neutral-300 hover:bg-neutral-700"
      >
        Verify
      </button>
    </div>
  );
}

function StepAge({ onChoice }: { onChoice: (ok: boolean) => void }) {
  const [tried, setTried] = useState(false);
  return (
    <div className="space-y-3">
      <p className="text-xs text-neutral-400">Укажите ваш возраст</p>
      <div className="flex gap-2">
        {['< 13', '13–17', '18+'].map((age) => (
          <button
            key={age}
            onClick={() => {
              if (age === '18+') {
                onChoice(true);
              } else {
                setTried(true);
              }
            }}
            className={`rounded border px-3 py-1 text-[10px] transition-colors ${
              age === '18+'
                ? 'border-neutral-600 text-neutral-400 hover:border-neutral-400'
                : 'border-neutral-700 text-neutral-600 hover:border-neutral-500'
            }`}
          >
            {age}
          </button>
        ))}
      </div>
      {tried && (
        <p className="text-[9px] text-red-800/70 animate-[fadeIn_0.2s_ease-in]">
          Для вашей безопасности этот возраст не поддерживается.
        </p>
      )}
    </div>
  );
}

function StepAccount({ onSubmit }: { onSubmit: () => void }) {
  return (
    <div className="space-y-3">
      <p className="text-xs text-neutral-400">Создайте аккаунт</p>
      <input
        type="text"
        placeholder="Email"
        className="w-full border border-neutral-700 bg-neutral-900 px-3 py-1.5 text-xs text-neutral-300 outline-none"
        readOnly
      />
      <input
        type="text"
        placeholder="Пароль"
        className="w-full border border-neutral-700 bg-neutral-900 px-3 py-1.5 text-xs text-neutral-300 outline-none"
        readOnly
      />
      <button
        onClick={onSubmit}
        className="w-full rounded bg-neutral-800 px-4 py-1.5 text-xs text-neutral-300 hover:bg-neutral-700"
      >
        Зарегистрироваться
      </button>
    </div>
  );
}

function StepNotifications({ onChoice }: { onChoice: () => void }) {
  return (
    <div className="space-y-3">
      <p className="text-xs text-neutral-400">Включить уведомления?</p>
      <p className="text-[10px] text-neutral-600">
        Мы хотим присылать вам важные уведомления.
        Например: «Ваш аккаунт удалён».
      </p>
      <div className="flex gap-2">
        <button
          onClick={onChoice}
          className="rounded bg-neutral-800 px-4 py-1.5 text-xs text-neutral-300 hover:bg-neutral-700"
        >
          Разрешить
        </button>
        <button
          onClick={onChoice}
          className="rounded border border-neutral-700 px-4 py-1.5 text-xs text-neutral-700"
        >
          Нет
        </button>
      </div>
      <p className="text-[9px] text-neutral-800">
        Кнопка «Нет» не работает. Для вашей безопасности.
      </p>
    </div>
  );
}

function StepOpenApp({ onChoice }: { onChoice: () => void }) {
  return (
    <div className="space-y-3">
      <p className="text-xs text-neutral-400">Открыть в приложении?</p>
      <div className="flex h-16 w-full items-center justify-center rounded border border-neutral-700">
        <span className="text-2xl">📱</span>
      </div>
      <button
        onClick={onChoice}
        className="w-full rounded bg-neutral-800 px-4 py-1.5 text-xs text-neutral-300 hover:bg-neutral-700"
      >
        Открыть
      </button>
      <button
        onClick={onChoice}
        className="block w-full text-center text-[10px] text-neutral-700 hover:text-neutral-500"
      >
        Продолжить в браузере
      </button>
    </div>
  );
}

function StepSubscription({ onChoose }: { onChoose: () => void }) {
  return (
    <div className="space-y-3">
      <p className="text-xs text-neutral-400">Выберите план</p>
      <div className="space-y-2">
        {[
          { name: 'Free', price: '0 ₽/мес' },
          { name: 'Premium', price: '299 ₽/мес' },
          { name: 'VPN', price: '599 ₽/мес' },
        ].map((p) => (
          <button
            key={p.name}
            onClick={onChoose}
            className="flex w-full items-center justify-between rounded border border-neutral-700 px-4 py-2 text-left hover:border-neutral-500"
          >
            <span className="text-xs text-neutral-400">{p.name}</span>
            <span className="text-[10px] text-neutral-600">{p.price}</span>
          </button>
        ))}
      </div>
      <p className="text-[9px] text-neutral-700">* VPN не поможет. Мы проверили.</p>
    </div>
  );
}

function StepPrivacy({ onSave }: { onSave: () => void }) {
  return (
    <div className="space-y-3">
      <p className="text-xs text-neutral-400">Настройки конфиденциальности</p>
      <div className="space-y-2 text-[10px] text-neutral-600">
        <label className="flex items-center gap-2">
          <input type="checkbox" defaultChecked className="accent-neutral-600" />
          <span>Разрешить слежку</span>
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" defaultChecked className="accent-neutral-600" />
          <span>Разрешить передачу данных партнёрам</span>
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" defaultChecked className="accent-neutral-600" />
          <span>Разрешить fingerprinting</span>
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" disabled className="accent-neutral-600" />
          <span className="text-neutral-700">Не отслеживать (недоступно)</span>
        </label>
      </div>
      <button
        onClick={onSave}
        className="w-full rounded bg-neutral-800 px-4 py-1.5 text-xs text-neutral-300 hover:bg-neutral-700"
      >
        Сохранить
      </button>
    </div>
  );
}

function StepFinalCaptcha({ onVerify }: { onVerify: () => void }) {
  return (
    <div className="space-y-3">
      <p className="text-xs text-neutral-400">Последняя проверка</p>
      <p className="text-[10px] text-neutral-600">
        Для вашей безопасности подтвердите, что вы всё ещё вы.
      </p>
      <div className="flex h-16 w-full items-center justify-center rounded border border-neutral-700">
        <span className="text-sm text-neutral-500">Select all images with a free internet</span>
      </div>
      <p className="text-[9px] text-neutral-700">0 / 9 выбрано</p>
      <button
        onClick={onVerify}
        className="w-full rounded bg-neutral-800 px-4 py-1.5 text-xs text-neutral-300 hover:bg-neutral-700"
      >
        Verify
      </button>
    </div>
  );
}
