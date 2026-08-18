'use client';

import { useState, useRef, useCallback, useEffect } from 'react';

export function SoundToggle() {
  const [on, setOn] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const nodesRef = useRef<OscillatorNode[]>([]);
  const gainRef = useRef<GainNode | null>(null);

  const startModem = useCallback(() => {
    const ctx = new AudioContext();
    ctxRef.current = ctx;
    const master = ctx.createGain();
    master.gain.value = 0.06;
    master.connect(ctx.destination);
    gainRef.current = master;

    // Simulate a very quiet, abstract dial-up carrier tone
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = 1070;
    const osc2 = ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.value = 1270;

    osc.connect(master);
    osc2.connect(master);
    osc.start();
    osc2.start();
    nodesRef.current = [osc, osc2];
  }, []);

  const stopSound = useCallback(() => {
    nodesRef.current.forEach((n) => {
      try { n.stop(); } catch { /* already stopped */ }
    });
    nodesRef.current = [];
    if (ctxRef.current) {
      ctxRef.current.close();
      ctxRef.current = null;
    }
  }, []);

  // Disconnect sound (for end of timeline)
  const playDisconnect = useCallback(() => {
    if (!gainRef.current || !ctxRef.current) return;
    const ctx = ctxRef.current;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = 800;
    const g = ctx.createGain();
    g.gain.value = 0.08;
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start();
    osc.frequency.linearRampToValueAtTime(100, ctx.currentTime + 2);
    g.gain.linearRampToValueAtTime(0, ctx.currentTime + 2.5);
    osc.stop(ctx.currentTime + 3);
    setTimeout(() => {
      stopSound();
      setOn(false);
    }, 3000);
  }, [stopSound]);

  const toggle = () => {
    if (on) {
      stopSound();
      setOn(false);
    } else {
      startModem();
      setOn(true);
    }
  };

  useEffect(() => {
    return () => stopSound();
  }, [stopSound]);

  return {
    on,
    toggle,
    playDisconnect,
  };
}
