'use client';

import { useEffect, useRef, useState } from 'react';
import { RunningGag } from './RunningGag';

interface TimelineEntry {
  year: string;
  title: string;
  text?: string;
  satire?: string;
  anon?: string;
  source?: { label: string; url: string };
  bright?: boolean;
  extra?: React.ReactNode;
  uiGarbage?: number; // 0-3 level of UI clutter
  gagIdx?: number;
}

const GAG_MAP: Record<number, number> = {
  4: 2,  // 2010s - подтвердите телефон
  7: 3,  // GDPR - подтвердите возраст
  8: 4,  // UK - подтвердите лицо
  9: 4,  // EU DSA
  10: 5, // AU - действительно ваше лицо
  11: 6, // AU enacted - вы всё ещё вы
};

const ENTRIES: TimelineEntry[] = [
  {
    year: '1989',
    title: 'Зачатие',
    text: 'Идея Всемирной паутины. Tim Berners-Lee proposè un système d’information hypertextué au CERN.',
    bright: true,
    anon: '\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588 100%',
  },
  {
    year: '1991',
    title: 'Рождение',
    text: 'Теперь документы могут ссылаться друг на друга через весь мир.',
    satire: 'Никаких аккаунтов.\nНикаких приложений.\nНикто ещё не спрашивает дату рождения.',
    bright: true,
    anon: '\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588 100%',
  },
  {
    year: '1990-е',
    title: 'Детство',
    text: 'WWW, IRC, FTP, Usenet, форумы, личные сайты.',
    satire: 'Вы могли разговаривать с человеком три года и знать о нём только то, что его зовут xX_DarkLord_Xx.',
    anon: '\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588 100%',
    bright: true,
  },
  {
    year: '2000-е',
    title: 'Переезд на платформы',
    text: 'Интернет всё ещё открыт.\nНо теперь удобнее зарегистрироваться.',
    anon: '\u2588\u2588\u2588\u2588\u2588\u2588\u2588░░░',
    uiGarbage: 0,
  },
  {
    year: '2010-е',
    title: 'Номер телефона',
    text: 'Для вашей безопасности нам необходимо убедиться, что это действительно вы.',
    anon: '\u2588\u2588\u2588\u2588\u2588░░░░░',
    uiGarbage: 1,
  },
  {
    year: '2012',
    title: 'Китай',
    satire: 'Никнейм всё ещё разрешён.\nПросто кто-то должен знать, кто за ним стоит.',
    source: {
      label: 'Dec 2012, NPC Standing Committee Decision',
      url: 'https://en.wikipedia.org/wiki/Internet_real-name_system_in_China',
    },
    anon: '\u2588\u2588\u2588\u2588░░░░░░░',
    extra: (
      <p className="mt-2 text-[11px] leading-relaxed text-neutral-600">
        Национальный закон КНР обязывает поставщиков интернет-услуг реализовать регистрацию по
        реальному имени. Указ Постоянного комитета ВСНП от декабря 2012 года.
      </p>
    ),
    uiGarbage: 1,
  },
  {
    year: '2015',
    title: 'Китай — расширенный порядок',
    satire: 'Ваш никнейм сохранён. Ваше настоящее имя — тоже.',
    source: {
      label: 'CAC, Feb 2015',
      url: 'https://www.dataprotectionreport.com/2015/02/china-requires-real-name-registration-and-bans-harmful-usernames',
    },
    anon: '\u2588\u2588\u2588░░░░░░░░░',
    extra: (
      <p className="mt-2 text-[11px] leading-relaxed text-neutral-600">
        Управление киберпространством КНР (CAC) анонсировало порядок, обязывающий пользователей
        регистрировать аккаунты на интернет-сервисах (блоги, микроблоги, соцсети) под реальными
        именами. Псевдонимы допускаются, но реальная идентификация обязательна.
      </p>
    ),
    uiGarbage: 1,
  },
  {
    year: '2018',
    title: 'GDPR',
    text: '25 мая 2018 года вступает в силу Общий регламент по защите данных ЕС.',
    satire: 'Теперь каждый сайт в мире спрашивает вас про куки.\nДаже те, что ничего не хранят.\nОсобенно те, что ничего не хранят.',
    source: {
      label: 'EUR-Lex, Regulation (EU) 2016/679',
      url: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj',
    },
    anon: '\u2588\u2588\u2588░░░░░░░░░',
    uiGarbage: 2,
  },
  {
    year: '2023',
    title: 'Великобритания',
    satire: 'Интернет:\n«Тебе есть 18?»\nПользователь:\n«Да.»\nИнтернет:\n«Раньше этого было достаточно.»',
    source: {
      label: 'Online Safety Act 2023, gov.uk',
      url: 'https://www.gov.uk/government/collections/online-safety-act',
    },
    anon: '\u2588\u2588░░░░░░░░░░',
    extra: (
      <div className="mt-3 space-y-2">
        <p className="text-[11px] text-neutral-600">Choose verification method:</p>
        <div className="space-y-1 text-[11px] text-neutral-500">
          <p>○ Face</p>
          <p>○ Photo ID</p>
          <p>○ Credit card</p>
          <p>○ Open banking</p>
          <p>○ Digital identity</p>
          <p>○ Somehow prove you&apos;re old</p>
        </div>
        <p className="mt-2 text-[10px] italic text-neutral-700">
          &quot;Trust me bro&quot; is no longer considered highly effective age assurance.
        </p>
        <p className="mt-2 text-[11px] leading-relaxed text-neutral-600">
          Online Safety Act 2023 получил королевскую санкцию в октябре 2023. 16 января 2025 Ofcom
          опубликовал руководство по Part 3. С 25 июля 2025 платформы обязаны использовать
          «highly effective age assurance» для защиты детей.
        </p>
      </div>
    ),
    uiGarbage: 2,
  },
  {
    year: '2024',
    title: 'Евросоюз — DSA',
    text: '17 февраля 2024: Digital Services Act в полной мере применяется ко всем very large online platforms.',
    satire: 'Платформы обязаны оценивать риски. И подтверждать возраст. И показывать, кто спонсировал контент. И не слишком рекомендовать.',
    source: {
      label: 'EUR-Lex, Regulation (EU) 2022/2065',
      url: 'https://eur-lex.europa.eu/eli/reg/2022/2065/oj',
    },
    anon: '\u2588\u2588░░░░░░░░░░',
    uiGarbage: 2,
  },
  {
    year: '28 нояб. 2024',
    title: 'Австралия',
    satire: 'Возраст интернета: 33 года.\nМинимальный возраст пользователя: уточняется.',
    source: {
      label: 'Online Safety Amendment (Social Media Minimum Age) Act 2024',
      url: 'https://www.aph.gov.au/Parliamentary_Business/Bills_Legislation/Bills_Search_Results/Result?bId=r7284',
    },
    anon: '\u2588░░░░░░░░░░░',
    extra: (
      <div className="mt-3 space-y-2">
        <div className="border border-neutral-800 bg-neutral-900/50 p-3 text-[11px] font-mono text-neutral-500">
          <p className="text-neutral-600">CREATE ACCOUNT</p>
          <p>Age: 15</p>
          <p className="mt-1 text-red-900">This feature has been disabled in your region.</p>
        </div>
        <p className="mt-2 text-[11px] leading-relaxed text-neutral-600">
          Парламент Австралии принял Online Safety Amendment (Social Media Minimum Age) Act 2024.
          Закон запрещает лицам моложе 16 лет создавать или иметь аккаунты на подлежащих
          регулированию социальных платформах. Вступил в силу 10 декабря 2025.
        </p>
      </div>
    ),
    uiGarbage: 3,
  },
  {
    year: '10 дек. 2025',
    title: 'Австралия — вступление в силу',
    satire: 'Мир впервые: возраст интернета больше, чем минимальный возраст пользователя.',
    source: {
      label: 'eSafety Commissioner',
      url: 'https://www.esafety.gov.au/about-us/industry-regulation/social-media-age-restrictions',
    },
    anon: '\u2588░░░░░░░░░░░',
    extra: (
      <p className="mt-2 text-[11px] leading-relaxed text-neutral-600">
        С 10 декабря 2025 платформы обязаны принимать «разумные меры» для предотвращения создания
        и использования аккаунтов лицами до 16 лет. Методы верификации возраста определяются
        платформами, государственный паспорт прямо не требуется.
      </p>
    ),
    uiGarbage: 3,
  },
  {
    year: '2026',
    title: '',
  },
];

function CookieBannerParody({ delay }: { delay: number }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  if (!visible) return null;
  return (
    <div className="ui-garbage-cookie my-4 rounded border border-neutral-700 p-3 text-[10px] text-neutral-400">
      <p className="mb-2 font-bold text-neutral-300">🍪 Мы используем куки</p>
      <p className="mb-2 text-neutral-500">
        Этот сайт использует cookies, fingerprinting, canvas tracking, WebGL fingerprinting,
        font enumeration и 47 других технологий, чтобы понять, кто вы.
      </p>
      <div className="flex gap-2">
        <button className="rounded bg-neutral-700 px-3 py-1 text-[10px] text-neutral-300 hover:bg-neutral-600">
          Accept all
        </button>
        <button className="rounded border border-neutral-700 px-3 py-1 text-[10px] text-neutral-500 hover:text-neutral-300">
          Manage (не работает)
        </button>
      </div>
    </div>
  );
}

function LoginWallParody() {
  return (
    <div className="my-4 rounded border border-neutral-700 bg-neutral-900 p-4 text-center">
      <p className="text-xs text-neutral-400 mb-3">Войдите, чтобы продолжить</p>
      <div className="space-y-2 text-[10px]">
        <button className="w-full rounded border border-neutral-700 px-3 py-1.5 text-neutral-500 hover:border-neutral-500 hover:text-neutral-300">
          Войти через Google
        </button>
        <button className="w-full rounded border border-neutral-700 px-3 py-1.5 text-neutral-500 hover:border-neutral-500 hover:text-neutral-300">
          Войти через Apple
        </button>
        <button className="w-full rounded border border-neutral-700 px-3 py-1.5 text-neutral-500 hover:border-neutral-500 hover:text-neutral-300">
          Войти через номер телефона
        </button>
      </div>
      <p className="mt-2 text-[9px] text-neutral-700">
        Для вашей безопасности мы передаём ваши данные всем трём одновременно.
      </p>
    </div>
  );
}

function CaptchaParody() {
  return (
    <div className="ui-garbage-captcha my-4 rounded border p-3 text-center">
      <p className="mb-2 text-[10px] text-neutral-500">Подтвердите, что вы не робот</p>
      <div className="mx-auto flex h-16 w-48 items-center justify-center rounded border-2 border-dashed border-neutral-400 bg-neutral-100">
        <span className="text-2xl text-neutral-400">🤖?</span>
      </div>
      <div className="mt-2 flex items-center justify-center gap-2">
        <div className="h-3 w-3 rounded border border-neutral-400" />
        <span className="text-[9px] text-neutral-500">Я не робот</span>
      </div>
      <p className="mt-1 text-[8px] text-neutral-400">
        Используем Invisible reCAPTCHA, canvas fingerprint и анализ поведения мыши.
      </p>
    </div>
  );
}

export function TimelineSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visibleEntries, setVisibleEntries] = useState<Set<number>>(new Set());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-idx'));
            setVisibleEntries((prev) => new Set(prev).add(idx));
          }
        });
      },
      { threshold: 0.15 }
    );

    const items = sectionRef.current?.querySelectorAll('[data-idx]');
    items?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{
        background: 'linear-gradient(to bottom, #f5f5f0 0%, #e8e4de 15%, #b0aca5 35%, #555 55%, #222 75%, #0a0a0a 100%)',
      }}
    >
      <div className="mx-auto max-w-2xl px-6 py-20">
        <h2 className="mb-16 text-center text-xs tracking-[0.4em] text-neutral-500 uppercase">
          Медленная смерть
        </h2>

        {/* Timeline line */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-3 top-0 bottom-0 w-px"
            style={{
              background: 'linear-gradient(to bottom, #999 0%, #444 50%, #222 100%)',
            }}
          />

          {ENTRIES.map((entry, idx) => {
            const isVisible = visibleEntries.has(idx);
            const isBright = entry.bright;
            const is2026 = entry.year === '2026';

            if (is2026) {
              return (
                <div key={idx} data-idx={idx} className="relative pl-12 pb-32">
                  <div className="absolute left-1.5 top-1 h-3 w-3 rounded-full bg-neutral-800" />
                  <div className="min-h-[40vh] flex flex-col items-center justify-center text-center">
                    <h3 className="text-lg text-neutral-300">Интернет всё ещё работает.</h3>
                    <div className="h-8" />
                    <h4 className="text-sm text-neutral-400">Просто теперь он хочет знать, кто вы.</h4>
                    <div className="h-8" />
                    <button className="rounded border border-neutral-700 bg-neutral-800 px-4 py-2 text-xs text-neutral-400 hover:bg-neutral-700">
                      Accept all
                    </button>
                  </div>
                  <RunningGag index={7} />
                </div>
              );
            }

            return (
              <div
                key={idx}
                data-idx={idx}
                className={`relative pl-12 pb-16 transition-opacity duration-700 ${
                  isVisible ? 'opacity-100' : 'opacity-0'
                }`}
              >
                {/* Dot */}
                <div
                  className={`absolute left-1.5 top-1 h-3 w-3 rounded-full ${
                    isBright ? 'bg-neutral-400' : 'bg-neutral-700'
                  }`}
                />

                {/* Content */}
                <div className={isBright ? 'old-web rounded p-4 -ml-4' : ''}>
                  {/* Year */}
                  <p
                    className={`mb-1 text-xs tracking-widest ${
                      isBright ? 'text-neutral-400' : 'text-neutral-600'
                    }`}
                  >
                    {entry.year}
                  </p>

                  {/* Title */}
                  <h3
                    className={`mb-3 text-sm font-normal ${
                      isBright ? 'text-neutral-700' : 'text-neutral-300'
                    }`}
                  >
                    {entry.title}
                  </h3>

                  {/* Main text */}
                  {entry.text && (
                    <p
                      className={`text-sm leading-relaxed whitespace-pre-line ${
                        isBright ? 'text-neutral-600' : 'text-neutral-500'
                      }`}
                    >
                      {entry.text}
                    </p>
                  )}

                  {/* Satire */}
                  {entry.satire && (
                    <p
                      className={`mt-3 text-sm leading-relaxed whitespace-pre-line italic ${
                        isBright ? 'text-neutral-500' : 'text-neutral-400'
                      }`}
                    >
                      {entry.satire}
                    </p>
                  )}

                  {/* Anonymity bar */}
                  {entry.anon && (
                    <p className="mt-4 anon-bar text-[11px] text-neutral-600">
                      ANONYMITY: {entry.anon}
                    </p>
                  )}

                  {/* Extra content (UK/AU/CN details) */}
                  {entry.extra}

                  {/* Source */}
                  {entry.source && (
                    <a
                      href={entry.source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="source-link mt-3 inline-block"
                    >
                      source: {entry.source.label}
                    </a>
                  )}

                  {/* UI Garbage */}
                  {entry.uiGarbage === 1 && (
                    <CookieBannerParody delay={idx * 200} />
                  )}
                  {entry.uiGarbage === 2 && (
                    <>
                      <CookieBannerParody delay={idx * 100} />
                      <LoginWallParody />
                      {GAG_MAP[idx] !== undefined && <RunningGag index={GAG_MAP[idx]!} />}
                    </>
                  )}
                  {entry.uiGarbage === 3 && (
                    <>
                      <CookieBannerParody delay={0} />
                      <CookieBannerParody delay={300} />
                      <LoginWallParody />
                      <CaptchaParody />
                      {GAG_MAP[idx] !== undefined && <RunningGag index={GAG_MAP[idx]!} />}
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
