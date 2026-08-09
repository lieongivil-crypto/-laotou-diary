'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  getExchangesForWork, getExchangesForWorld, matchReply,
  getWorksWithDialogue, getCrossOverWorlds,
} from '@/lib/dialogue-pool';
import StoryTimeline from '@/components/StoryTimeline';
import type { CharacterProfile } from '@/lib/characters';
import type { WorkListItem } from '@/lib/types';

interface Message {
  id: number;
  from: 'bao' | 'chan';
  text: string;
  time: string;
  recalled?: boolean;
}

interface Props {
  cpWorks: WorkListItem[];
  zhangZeyu: CharacterProfile;
  suXinhao: CharacterProfile;
}

const WORKS = getWorksWithDialogue();
const CROSSOVER_WORLDS = getCrossOverWorlds();
type Mode = 'fanfic' | 'crossover';
const CONTACTS = { bao: '张泽禹', chan: '苏新皓' };
const now = () => { const d = new Date(); return `${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`; };

export default function BaoChanClient({ cpWorks, zhangZeyu, suXinhao }: Props) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [totalViews, setTotalViews] = useState(0);
  useEffect(() => {
    const v = localStorage.getItem('laotou-total-views') || '1024';
    setTotalViews(parseInt(v) + 1);
    localStorage.setItem('laotou-total-views', String(parseInt(v) + 1));
  }, []);

  const [input, setInput] = useState('');
  const [speaker, setSpeaker] = useState<'bao' | 'chan'>('bao');
  const [mode, setMode] = useState<Mode>('fanfic');
  const [selectedWork, setSelectedWork] = useState(WORKS[0]?.slug || '');
  const [selectedWorld, setSelectedWorld] = useState(CROSSOVER_WORLDS[0]);
  const [isTyping, setIsTyping] = useState(false);
  const msgEndRef = useRef<HTMLDivElement>(null);
  const msgIdRef = useRef(1);

  useEffect(() => { msgEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, isTyping]);

  const addMessage = (from: 'bao' | 'chan', text: string) => {
    if (!text.trim()) return;
    setMessages(prev => [...prev, { id: msgIdRef.current++, from, text: text.trim(), time: now() }]);
    setSpeaker(from === 'bao' ? 'chan' : 'bao');
  };

  const aiGenerate = () => {
    const exchanges = mode === 'fanfic' ? getExchangesForWork(selectedWork) : getExchangesForWorld(selectedWorld);
    const exchange = exchanges[Math.floor(Math.random() * exchanges.length)];
    setIsTyping(true);
    exchange.forEach((line, i) => {
      setTimeout(() => {
        if (i === 0) setIsTyping(false);
        setMessages(prev => {
          if (prev.some(m => m.text === line.text && !m.recalled)) return prev;
          return [...prev, { id: msgIdRef.current++, from: line.from, text: line.text, time: now() }];
        });
      }, 600 + i * 700);
    });
  };

  const aiReply = () => {
    if (messages.length === 0) return;
    const lastMsg = [...messages].reverse().find(m => !m.recalled);
    if (!lastMsg) return;
    const targetFrom = lastMsg.from === 'bao' ? 'chan' : 'bao';
    const reply = matchReply(selectedWork, lastMsg.text, targetFrom);
    setIsTyping(true);
    setTimeout(() => { setIsTyping(false); addMessage(targetFrom, reply); }, 1000);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); addMessage(speaker, input); setInput(''); }
  };

  const currentLabel = mode === 'fanfic' ? WORKS.find(w => w.slug === selectedWork)?.title || '选择' : selectedWorld;

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--theme-background)' }}>
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 flex-shrink-0" style={{ borderBottom: '1px solid var(--theme-border)' }}>
        <Link href="/" className="text-xs font-heading tracking-wider text-[var(--theme-text-secondary)] hover:text-[var(--theme-accent)]">← 返回</Link>
        <div className="text-center">
          <p className="text-sm font-heading font-semibold text-[var(--theme-text)]">宝铲 · 捡手机</p>
          <p className="text-[10px] text-[var(--theme-text-secondary)] opacity-40">{mode === 'fanfic' ? currentLabel : `穿越·${selectedWorld}`}</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setMode(m => m === 'fanfic' ? 'crossover' : 'fanfic')}
            className="text-[10px] font-heading tracking-wider px-2.5 py-1 rounded-full border transition-colors"
            style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-text-secondary)' }}>
            {mode === 'fanfic' ? '同人' : '穿越'}
          </button>
          <select
            value={mode === 'fanfic' ? selectedWork : selectedWorld}
            onChange={e => mode === 'fanfic' ? setSelectedWork(e.target.value) : setSelectedWorld(e.target.value)}
            className="text-[10px] font-heading tracking-wider px-2 py-1 rounded-full border bg-transparent"
            style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-text-secondary)' }}>
            {(mode === 'fanfic' ? WORKS : CROSSOVER_WORLDS.map(w => ({ slug: w, title: w }))).map(item => (
              <option key={item.slug} value={item.slug}>{item.title}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4" style={{ background: 'var(--theme-background)' }}>
        {messages.length === 0 && !isTyping && (
          <div className="flex flex-col items-center justify-center py-32 opacity-20">
            <span className="text-4xl mb-3">🐕 🐰</span>
            <p className="text-xs font-hand text-center">选一篇文 → ✨ 生成对话</p>
          </div>
        )}

        <AnimatePresence>
          {messages.map((msg, i) => {
            const showTime = i === 0 || messages[i-1].time !== msg.time;
            const isChan = msg.from === 'chan';
            return (
              <motion.div key={msg.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ type: 'spring', stiffness: 500, damping: 30 }}>
                {showTime && <p className="text-center text-[10px] text-[var(--theme-text-secondary)] opacity-25 my-3 font-heading">{msg.time}</p>}
                <div className={`flex items-end gap-2 mb-2 ${isChan ? 'flex-row-reverse' : ''}`}>
                  <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs flex-shrink-0"
                    style={{ background: isChan ? 'rgba(238,63,77,0.12)' : 'rgba(91,140,90,0.12)' }}>
                    {isChan ? '🐰' : '🐕'}
                  </div>
                  {msg.recalled ? (
                    <div className="px-3 py-1.5 rounded-xl text-xs italic opacity-40 text-[var(--theme-text-secondary)]">
                      {CONTACTS[msg.from]} 撤回了一条消息
                    </div>
                  ) : (
                    <div className={`max-w-[70%] px-3.5 py-2 rounded-xl text-sm leading-relaxed
                      ${isChan ? 'rounded-br-sm text-white' : 'rounded-bl-sm text-[var(--theme-text)]'}`}
                      style={{ background: isChan ? 'var(--theme-accent)' : 'var(--theme-paper)', border: isChan ? 'none' : '1px solid var(--theme-border)' }}>
                      {msg.text}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {isTyping && (
          <div className="flex items-center gap-2 ml-9 mb-2">
            <div className="bg-[var(--theme-paper)] rounded-xl rounded-bl-sm px-4 py-2 flex gap-1 border" style={{ borderColor: 'var(--theme-border)' }}>
              <span className="w-1.5 h-1.5 bg-[var(--theme-text-secondary)] opacity-30 rounded-full animate-bounce" />
              <span className="w-1.5 h-1.5 bg-[var(--theme-text-secondary)] opacity-30 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-1.5 h-1.5 bg-[var(--theme-text-secondary)] opacity-30 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        )}
        <div ref={msgEndRef} />
      </div>

      {/* Input */}
      <div className="flex items-center gap-2 px-4 py-3 flex-shrink-0" style={{ borderTop: '1px solid var(--theme-border)', background: 'var(--theme-paper)' }}>
        <button onClick={aiGenerate} className="w-7 h-7 rounded-full flex items-center justify-center text-xs hover:scale-110 transition-transform" style={{ background: 'var(--theme-decoration)' }}>✨</button>
        <button onClick={aiReply} disabled={messages.length === 0} className="w-7 h-7 rounded-full flex items-center justify-center text-xs hover:scale-110 transition-transform disabled:opacity-20" style={{ background: 'var(--theme-decoration)' }}>💬</button>
        <button onClick={() => setSpeaker(s => s === 'bao' ? 'chan' : 'bao')} className="w-7 h-7 rounded-full flex items-center justify-center text-sm border" style={{ borderColor: 'var(--theme-border)' }}>{speaker === 'bao' ? '🐕' : '🐰'}</button>
        <input type="text" value={input} onChange={e => setInput(e.target.value)} onKeyDown={handleKeyDown}
          placeholder={speaker === 'bao' ? '张泽禹…' : '苏新皓…'}
          className="flex-1 px-3 py-1.5 rounded-full text-sm font-body bg-transparent border focus:outline-none"
          style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-text)' }} />
        <button onClick={() => { addMessage(speaker, input); setInput(''); }}
          className="w-7 h-7 rounded-full flex items-center justify-center text-xs text-white"
          style={{ background: speaker === 'chan' ? 'var(--theme-accent)' : 'var(--theme-accent-secondary)' }}>↑</button>
      </div>
    </div>
  );
}
