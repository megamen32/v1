'use client';

import { RunningGag } from './RunningGag';

export function EpitaphSection() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-6 py-20">
      {/* Tombstone */}
      <div className="tombstone max-w-xl">
        {/* Tombstone shape */}
        <div className="relative mx-auto w-64">
          {/* Top arch */}
          <div className="mx-auto h-8 w-full rounded-t-full border border-neutral-700 bg-neutral-900/50" />
          {/* Body */}
          <div className="border-x border-b border-neutral-700 bg-neutral-900/50 px-8 pb-8 pt-4">
            <h2 className="mb-2">INTERNET</h2>
            <p className="mb-4 text-sm tracking-[0.2em] text-neutral-500">
              1991 — дата смерти уточняется
            </p>
            <p className="text-sm italic text-neutral-400">
              Он соединял людей.
              <br />
              Пока люди не начали
              <br />
              соединять аккаунты с документами.
            </p>
          </div>
          {/* Base */}
          <div className="mx-auto h-3 w-80 border-x border-b border-neutral-700 bg-neutral-900/50" />
        </div>

        {/* Epitaph text */}
        <div className="mt-16 max-w-lg text-left text-sm leading-loose text-neutral-500">
          <p>Здесь покоится интернет.</p>
          <p className="mt-4">
            В молодости он был открытым протоколом, разработанным то ли военными, то ли учёными —
            то ли чтобы взорвать мир в случае атомной атаки, как рука мертвеца,
            то ли обмениваться научными статьями.
          </p>
          <p className="mt-4">Потом стал платформой.</p>
          <p>Потом приложением.</p>
          <p>Потом аккаунтом.</p>
          <p>Потом аккаунтом с номером телефона.</p>
          <p>Потом аккаунтом с подтверждением возраста.</p>
          <p className="mt-4">Причина смерти устанавливается.</p>
          <p className="mt-2 text-neutral-700 cursor-not-allowed">
            Для просмотра заключения подтвердите возраст.
          </p>
        </div>
      </div>

      <div className="mt-16">
        <RunningGag index={1} />
      </div>
    </section>
  );
}
