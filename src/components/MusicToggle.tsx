'use client';

import { useState, useRef, useEffect } from 'react';

interface MusicToggleProps {
  musicSrc: string;
}

/**
 * 背景音乐开关
 *
 * 设计：低调优雅，不打扰阅读。
 * 默认静音，点击开启。
 * 开启时图标有微弱的呼吸动画。
 */
export default function MusicToggle({ musicSrc }: MusicToggleProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showTip, setShowTip] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // 首次显示提示，3 秒后消失
  useEffect(() => {
    const timer = setTimeout(() => setShowTip(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  const toggle = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(() => {
        // 浏览器可能阻止自动播放
      });
      setIsPlaying(true);
    }
    setShowTip(false);
  };

  // 音频结束后循环
  const handleEnded = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
    }
  };

  return (
    <div className="relative">
      <audio
        ref={audioRef}
        src={musicSrc}
        onEnded={handleEnded}
        loop={false}
        preload="none"
      />

      <button
        onClick={toggle}
        className={`flex items-center gap-1.5 transition-all duration-500 rounded-full px-2 py-1
          ${isPlaying
            ? 'text-[var(--theme-accent)] opacity-90'
            : 'text-[var(--theme-text-secondary)] opacity-40 hover:opacity-70'
          }`}
        title={isPlaying ? '暂停音乐' : '播放背景音乐'}
        aria-label={isPlaying ? '暂停音乐' : '播放背景音乐'}
      >
        {/* 音符图标 */}
        <span className={`text-sm transition-transform duration-300 ${isPlaying ? 'scale-110' : ''}`}>
          {isPlaying ? '♪' : '♫'}
        </span>

        {/* 音乐标题 */}
        {isPlaying && (
          <span className="text-[10px] font-heading tracking-wider hidden md:inline animate-fade-in">
            {isPlaying ? '牧神午后' : ''}
          </span>
        )}
      </button>

      {/* 首次提示 */}
      {showTip && !isPlaying && (
        <span
          className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap
                     text-[9px] font-heading tracking-wider text-[var(--theme-text-secondary)] opacity-40
                     animate-fade-in pointer-events-none"
        >
          点此播放音乐
        </span>
      )}
    </div>
  );
}
