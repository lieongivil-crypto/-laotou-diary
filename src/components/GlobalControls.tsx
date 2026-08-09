'use client';

import { useState, useEffect, useRef } from 'react';
import { useTheme } from './ThemeProvider';

export default function GlobalControls({ musicSrc }: { musicSrc?: string }) {
  const { isDark, toggleDark } = useTheme();
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (musicSrc) {
      audioRef.current = new Audio(musicSrc);
      audioRef.current.loop = true;
    }
  }, [musicSrc]);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) { audioRef.current.pause(); }
    else { audioRef.current.play(); }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100] flex flex-col gap-4">
      {/* 音乐控制器 */}
      {musicSrc && (
        <button onClick={toggleMusic}
          className="w-14 h-14 rounded-full flex items-center justify-center shadow-xl transition-all hover:scale-110 active:scale-95 border border-white/20"
          style={{ background: 'var(--theme-text)', color: 'var(--theme-paper)' }}>
          <span className="text-xl">{isPlaying ? '♪' : '♫'}</span>
        </button>
      )}
      {/* 暗黑/亮色切换 */}
      <button onClick={toggleDark}
        className="w-14 h-14 rounded-full flex items-center justify-center shadow-xl transition-all hover:scale-110 active:scale-95 border border-white/20"
        style={{ background: 'var(--theme-accent)', color: 'white' }}>
        <span className="text-xl">{isDark ? '☀' : '☾'}</span>
      </button>
    </div>
  );
}
