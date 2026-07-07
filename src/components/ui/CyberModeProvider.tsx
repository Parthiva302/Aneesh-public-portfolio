"use client";

import React, { useEffect } from 'react';
import { useKonamiCode } from '@/hooks/useKonamiCode';

export function CyberModeProvider({ children }: { children: React.ReactNode }) {
  const isCyberMode = useKonamiCode();

  useEffect(() => {
    if (isCyberMode) {
      document.documentElement.classList.add('cyber-mode');
    } else {
      document.documentElement.classList.remove('cyber-mode');
    }
  }, [isCyberMode]);

  return (
    <>
      {isCyberMode && (
        <div className="fixed inset-0 z-[9999] pointer-events-none border-4 border-green-500/50 shadow-[inset_0_0_50px_rgba(34,197,94,0.3)] mix-blend-screen overflow-hidden">
          {/* Matrix rain effect simplified */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')] opacity-20 mix-blend-color-dodge animate-pulse" />
          <div className="absolute top-4 right-4 text-green-500 font-mono text-sm font-bold bg-black/80 px-3 py-1 rounded border border-green-500/50">
            SYSTEM OVERRIDE: ACTIVE
          </div>
        </div>
      )}
      {children}
    </>
  );
}
