'use client';

const FACTORS = [
  { label: 'Centralization', checked: true },
  { label: 'Walled gardens', checked: true },
  { label: 'Login walls', checked: true },
  { label: 'Tracking', checked: true },
  { label: 'Age gates', checked: true },
  { label: 'Geo restrictions', checked: true },
  { label: '"Open in app"', checked: true },
  { label: 'Cookie consent dialogs', checked: true },
  { label: 'Humans', checked: null },
];

export function AutopsySection() {
  return (
    <section className="flex min-h-screen items-center justify-center px-6 py-20">
      <div className="medical-report w-full max-w-lg p-8">
        <p className="mb-1 text-[10px] tracking-[0.3em] text-neutral-700 uppercase">
          Case File
        </p>
        <h2 className="mb-6 text-sm tracking-widest text-neutral-300 uppercase">
          Internet Autopsy Report
        </h2>

        <div className="space-y-3 text-xs">
          <div className="flex justify-between">
            <span className="text-neutral-600">Patient:</span>
            <span className="text-neutral-400">World Wide Web</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-600">Condition:</span>
            <span className="text-neutral-400">Fragmented</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-600">Cause of death:</span>
            <span className="text-neutral-400">Pending</span>
          </div>
        </div>

        <div className="mt-8">
          <p className="mb-3 text-[10px] tracking-[0.2em] text-neutral-600 uppercase">
            Contributing factors
          </p>
          <div className="space-y-2">
            {FACTORS.map((f) => (
              <div key={f.label} className="flex items-center gap-3 text-xs text-neutral-500">
                <span className="w-4 text-center">
                  {f.checked === true ? (
                    <span className="text-neutral-400">[✓]</span>
                  ) : f.checked === false ? (
                    <span className="text-neutral-700">[✗]</span>
                  ) : (
                    <span className="text-neutral-600">[?]</span>
                  )}
                </span>
                <span>{f.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 border-t border-neutral-800 pt-6">
          <p className="mb-1 text-[10px] tracking-[0.2em] text-neutral-600 uppercase">
            Official cause of death
          </p>
          <p className="text-sm italic text-neutral-400">
            Terms and conditions apply.
          </p>
        </div>
      </div>
    </section>
  );
}
