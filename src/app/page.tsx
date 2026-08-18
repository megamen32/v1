'use client';

import { useState, useEffect, useCallback } from 'react';
import { ConsoleLogs } from '@/components/memorial/ConsoleLogs';
import { ConnectionLost } from '@/components/memorial/ConnectionLost';
import { HeroSection } from '@/components/memorial/HeroSection';
import { EpitaphSection } from '@/components/memorial/EpitaphSection';
import { TimelineSection } from '@/components/memorial/TimelineSection';
import { AutopsySection } from '@/components/memorial/AutopsySection';
import { Terminal } from '@/components/memorial/Terminal';
import { UiGarbageWall } from '@/components/memorial/UiGarbageWall';
import { FinalSection } from '@/components/memorial/FinalSection';
import { AdminLoginModal } from '@/components/memorial/AdminLoginModal';
import { SoundToggle } from '@/components/memorial/SoundToggle';

export default function Page() {
  const [adminOpen, setAdminOpen] = useState(false);
  const [heroDone, setHeroDone] = useState(false);
  const sound = SoundToggle();

  // Force scroll to top on first load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleHeroComplete = useCallback(() => {
    setHeroDone(true);
  }, []);

  return (
    <>
      <ConsoleLogs />
      <ConnectionLost />
      <AdminLoginModal open={adminOpen} onClose={() => setAdminOpen(false)} />

      {/* Hero overlay - blocks everything until complete */}
      {!heroDone && <HeroSection soundToggle={sound} onComplete={handleHeroComplete} />}

      <main className="min-h-screen">
        {/* Phase 1: Epitaph */}
        <EpitaphSection />

        {/* Phase 2: Timeline */}
        <TimelineSection />

        {/* Phase 3: Autopsy Report */}
        <AutopsySection />

        {/* Phase 4: Terminal */}
        <section className="flex items-center justify-center px-6 py-20">
          <div className="w-full max-w-lg">
            <Terminal onResurrect={() => setAdminOpen(true)} />
            <p className="mt-3 text-center text-[10px] text-neutral-700">
              Для вашей безопасности все команды логируются.
            </p>
          </div>
        </section>

        {/* Phase 5: UI Garbage Wall */}
        <UiGarbageWall />

        {/* Phase 6: Final Screen */}
        <FinalSection playDisconnect={sound.playDisconnect} />
      </main>
    </>
  );
}
