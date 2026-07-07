"use client";

import { useEffect, useState } from 'react';

const KONAMI_CODE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a'
];

export function useKonamiCode() {
  const [success, setSuccess] = useState(false);
  const [inputIndex, setInputIndex] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // If we already unlocked it, do nothing (or we could toggle)
      if (success) {
        if (e.key === 'Escape') setSuccess(false); // Press Esc to exit cyber mode
        return;
      }

      if (e.key === KONAMI_CODE[inputIndex]) {
        if (inputIndex === KONAMI_CODE.length - 1) {
          setSuccess(true);
          setInputIndex(0);
        } else {
          setInputIndex(inputIndex + 1);
        }
      } else {
        // Reset if key is wrong
        setInputIndex(0);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [inputIndex, success]);

  return success;
}
