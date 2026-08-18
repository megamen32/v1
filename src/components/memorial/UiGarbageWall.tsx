'use client';

import { useState } from 'react';

export function UiGarbageWall() {
  const [step, setStep] = useState(0);

  const layers = [
    // 0: Cookie banner
    <div key="cookie" className="space-y-3">
      <p className="text-xs text-neutral-400">🍪 Мы используем cookies</p>
      <p className="text-[10px] text-neutral-600">
        Этот сайт и 847 партнёров используют cookies, чтобы улучшить ваш опыт.
        Отказ невозможен.
      </p>
      <button
        onClick={() => setStep(1)}
        className="rounded bg-neutral-800 px-4 py-1.5 text-xs text-neutral-300 hover:bg-neutral-700"
      >
        Accept all
      </button>
    </div>,

    // 1: CAPTCHA
    <div key="captcha" className="space-y-3">
      <p className="text-xs text-neutral-400">Подтвердите, что вы не робот</p>
      <div className="flex h-20 w-56 items-center justify-center rounded border-2 border-dashed border-neutral-600">
        <span className="text-3xl">🤖</span>
        <span className="ml-2 text-neutral-500">= Вы?</span>
      </div>
      <button
        onClick={() => setStep(2)}
        className="rounded bg-neutral-800 px-4 py-1.5 text-xs text-neutral-300 hover:bg-neutral-700"
      >
        Verify
      </button>
    </div>,

    // 2: Age verification
    <div key="age" className="space-y-3">
      <p className="text-xs text-neutral-400">Укажите ваш возраст</p>
      <div className="flex gap-2">
        {['< 13', '13–17', '18+'].map((age) => (
          <button
            key={age}
            onClick={() => {
              if (age === '18+') setStep(3);
            }}
            className="rounded border border-neutral-700 px-3 py-1 text-[10px] text-neutral-500 hover:border-neutral-500"
          >
            {age}
          </button>
        ))}
      </div>
      {false && <p className="text-[9px] text-red-900">Access denied.</p>}
    </div>,

    // 3: Create account
    <div key="account" className="space-y-3">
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
        onClick={() => setStep(4)}
        className="w-full rounded bg-neutral-800 px-4 py-1.5 text-xs text-neutral-300 hover:bg-neutral-700"
      >
        Зарегистрироваться
      </button>
    </div>,

    // 4: Enable notifications
    <div key="notif" className="space-y-3">
      <p className="text-xs text-neutral-400">Включить уведомления?</p>
      <p className="text-[10px] text-neutral-600">
        Мы хотим присылать вам важные уведомления.
        Например: «Ваш аккаунт удалён».
      </p>
      <div className="flex gap-2">
        <button
          onClick={() => setStep(5)}
          className="rounded bg-neutral-800 px-4 py-1.5 text-xs text-neutral-300 hover:bg-neutral-700"
        >
          Разрешить
        </button>
        <button className="rounded border border-neutral-700 px-4 py-1.5 text-xs text-neutral-700">
          Нет
        </button>
      </div>
    </div>,

    // 5: Open in app
    <div key="app" className="space-y-3">
      <p className="text-xs text-neutral-400">Открыть в приложении?</p>
      <div className="flex h-16 w-full items-center justify-center rounded border border-neutral-700">
        <span className="text-2xl">📱</span>
      </div>
      <button
        onClick={() => setStep(6)}
        className="w-full rounded bg-neutral-800 px-4 py-1.5 text-xs text-neutral-300 hover:bg-neutral-700"
      >
        Открыть
      </button>
      <button
        onClick={() => setStep(6)}
        className="block w-full text-center text-[10px] text-neutral-700 hover:text-neutral-500"
      >
        Продолжить в браузере
      </button>
    </div>,

    // 6: Subscription
    <div key="sub" className="space-y-3">
      <p className="text-xs text-neutral-400">Выберите план</p>
      <div className="space-y-2">
        {[{ name: 'Free', price: '0 ₽/мес' }, { name: 'Premium', price: '299 ₽/мес' }, { name: 'VPN', price: '599 ₽/мес' }].map((p) => (
          <button
            key={p.name}
            onClick={() => setStep(7)}
            className="flex w-full items-center justify-between rounded border border-neutral-700 px-4 py-2 text-left hover:border-neutral-500"
          >
            <span className="text-xs text-neutral-400">{p.name}</span>
            <span className="text-[10px] text-neutral-600">{p.price}</span>
          </button>
        ))}
      </div>
      <p className="text-[9px] text-neutral-700">
        * VPN не поможет. Мы проверили.
      </p>
    </div>,

    // 7: Privacy preferences
    <div key="privacy" className="space-y-3">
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
        onClick={() => setStep(8)}
        className="w-full rounded bg-neutral-800 px-4 py-1.5 text-xs text-neutral-300 hover:bg-neutral-700"
      >
        Сохранить
      </button>
    </div>,

    // 8: Another CAPTCHA
    <div key="captcha2" className="space-y-3">
      <p className="text-xs text-neutral-400">Последняя проверка</p>
      <p className="text-[10px] text-neutral-600">
        Для вашей безопасности подтвердите, что вы всё ещё вы.
      </p>
      <div className="flex h-16 w-full items-center justify-center rounded border border-neutral-700">
        <span className="text-lg text-neutral-500">Select all images with a free internet</span>
      </div>
      <button
        onClick={() => setStep(9)}
        className="w-full rounded bg-neutral-800 px-4 py-1.5 text-xs text-neutral-300 hover:bg-neutral-700"
      >
        Verify
      </button>
    </div>,
  ];

  if (step >= 9) {
    return (
      <div className="flex min-h-screen items-center justify-center px-6 py-20">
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

  return (
    <div className="flex min-h-screen items-center justify-center px-6 py-20">
      <div className="w-full max-w-sm rounded border border-neutral-800 bg-neutral-950 p-8">
        <p className="mb-1 text-[9px] text-neutral-700">
          Шаг {step + 1} из 9
        </p>
        {layers[step]}
      </div>
    </div>
  );
}
