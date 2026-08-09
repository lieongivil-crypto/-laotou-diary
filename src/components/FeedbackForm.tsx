'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type FeedbackType = '感想' | '纠错' | '催更' | '投稿' | '其他';

interface FormData {
  nickname: string;
  type: FeedbackType;
  content: string;
}

const FORMSPREE_ID = 'xvwkyzdq';
const FEEDBACK_TYPES: FeedbackType[] = ['感想', '纠错', '催更', '投稿', '其他'];

export default function FeedbackForm() {
  const [formData, setFormData] = useState<FormData>({
    nickname: '',
    type: '感想',
    content: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [showToast, setShowToast] = useState(false);
  const honeypotRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 反垃圾检查
    if (honeypotRef.current?.value) {
      // 静默成功，不提交
      setStatus('success');
      setFormData({ nickname: '', type: '感想', content: '' });
      return;
    }

    // 验证
    if (!formData.content.trim()) return;

    setStatus('sending');

    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nickname: formData.nickname || '匿名读者',
          type: formData.type,
          content: formData.content,
        }),
      });

      if (res.ok) {
        setStatus('success');
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
        setFormData({ nickname: '', type: '感想', content: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const handleReset = () => {
    setStatus('idle');
    setFormData({ nickname: '', type: '感想', content: '' });
  };

  return (
    <>
      {/* Toast 提示 */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-8 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-lg
                       shadow-lg font-heading text-sm tracking-wider"
            style={{
              background: 'var(--color-accent)',
              color: 'white',
            }}
          >
            发送成功，感谢你的来信！
          </motion.div>
        )}
      </AnimatePresence>

      {/* 信封容器 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        className="relative"
      >
        {/* 信纸主体 */}
        <div
          className="rounded-sm overflow-hidden aged-paper"
          style={{
            background: 'var(--color-paper)',
            border: '1px solid rgba(0,0,0,0.08)',
            boxShadow: '0 1px 3px rgba(0,0,0,0.04), 0 4px 12px rgba(0,0,0,0.03)',
          }}
        >
          {/* 信纸顶部装饰线 */}
          <div
            className="h-1 w-full"
            style={{
              background: 'linear-gradient(90deg, var(--color-accent) 0%, transparent 100%)',
              opacity: 0.15,
            }}
          />

          <div className="p-6 md:p-10">
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                /* 成功状态 */
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="text-center py-16"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                    className="text-5xl mb-6"
                  >
                    📬
                  </motion.div>
                  <h3
                    className="font-heading text-xl mb-3 tracking-wide"
                    style={{ color: 'var(--color-ink)' }}
                  >
                    投递成功
                  </h3>
                  <p
                    className="font-body text-sm leading-relaxed mb-8"
                    style={{ color: 'var(--color-ink-muted)' }}
                  >
                    你的信已经放进邮筒了，老头会认真阅读每一封信。
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleReset}
                    className="px-6 py-2 rounded-full font-heading text-xs tracking-widest
                               border transition-all duration-300 hover:border-[var(--color-accent)]"
                    style={{
                      borderColor: 'rgba(0,0,0,0.12)',
                      color: 'var(--color-ink-muted)',
                    }}
                  >
                    再写一封
                  </motion.button>
                </motion.div>
              ) : (
                /* 表单 */
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                  noValidate
                >
                  {/* Honeypot 反垃圾字段 */}
                  <input
                    ref={honeypotRef}
                    type="text"
                    name="_gotcha"
                    tabIndex={-1}
                    autoComplete="off"
                    style={{ display: 'none' }}
                  />

                  {/* 昵称字段 */}
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <label
                      htmlFor="feedback-nickname"
                      className="block text-xs font-heading tracking-widest mb-2 uppercase"
                      style={{ color: 'var(--color-ink-muted)', opacity: 0.5 }}
                    >
                      寄信人
                    </label>
                    <input
                      id="feedback-nickname"
                      type="text"
                      value={formData.nickname}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, nickname: e.target.value }))
                      }
                      placeholder="你的名字（可选）"
                      className="w-full px-4 py-3 rounded bg-transparent font-body text-sm
                                 transition-all duration-300 focus:outline-none"
                      style={{
                        color: 'var(--color-ink)',
                        borderBottom: '1px solid rgba(0,0,0,0.08)',
                        background: 'transparent',
                      }}
                      onFocus={(e) => {
                        e.target.style.borderBottomColor = 'var(--color-accent)';
                        e.target.style.borderBottomWidth = '2px';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderBottomColor = 'rgba(0,0,0,0.08)';
                        e.target.style.borderBottomWidth = '1px';
                      }}
                    />
                  </motion.div>

                  {/* 类型选择 */}
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 }}
                  >
                    <label
                      htmlFor="feedback-type"
                      className="block text-xs font-heading tracking-widest mb-3 uppercase"
                      style={{ color: 'var(--color-ink-muted)', opacity: 0.5 }}
                    >
                      信件类型
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {FEEDBACK_TYPES.map((type) => (
                        <motion.button
                          key={type}
                          type="button"
                          onClick={() =>
                            setFormData((prev) => ({ ...prev, type }))
                          }
                          className="px-4 py-1.5 rounded-full font-heading text-xs tracking-wider
                                     transition-all duration-300"
                          style={
                            formData.type === type
                              ? {
                                  background: 'var(--color-ink)',
                                  color: 'white',
                                }
                              : {
                                  background: 'transparent',
                                  color: 'var(--color-ink-muted)',
                                  border: '1px solid rgba(0,0,0,0.08)',
                                }
                          }
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          {type}
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>

                  {/* 内容字段 - 信纸横线效果 */}
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <label
                      htmlFor="feedback-content"
                      className="block text-xs font-heading tracking-widest mb-2 uppercase"
                      style={{ color: 'var(--color-ink-muted)', opacity: 0.5 }}
                    >
                      正文 <span style={{ color: 'var(--color-accent)' }}>*</span>
                    </label>
                    <div className="relative">
                      <textarea
                        id="feedback-content"
                        value={formData.content}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, content: e.target.value }))
                        }
                        placeholder="写点什么吧…&#10;可以是对某篇文的读后感，可以是一个灵感，也可以是路过想说的一句话。"
                        rows={8}
                        required
                        className="w-full px-4 py-3 rounded bg-transparent font-body text-sm resize-none
                                   leading-loose transition-all duration-300 focus:outline-none"
                        style={{
                          color: 'var(--color-ink)',
                          border: '1px solid rgba(0,0,0,0.08)',
                          background:
                            'repeating-linear-gradient(transparent, transparent 31px, rgba(0,0,0,0.02) 31px, rgba(0,0,0,0.02) 32px)',
                          backgroundSize: '100% 32px',
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = 'var(--color-accent)';
                          e.target.style.borderWidth = '2px';
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = 'rgba(0,0,0,0.08)';
                          e.target.style.borderWidth = '1px';
                        }}
                      />
                    </div>
                  </motion.div>

                  {/* 提交按钮 - 邮戳风格 */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 }}
                    className="flex justify-end pt-4"
                  >
                    <motion.button
                      type="submit"
                      disabled={status === 'sending' || !formData.content.trim()}
                      whileHover={{ scale: status !== 'sending' ? 1.02 : 1 }}
                      whileTap={{ scale: status !== 'sending' ? 0.98 : 1 }}
                      className="inline-flex items-center gap-2 px-8 py-2.5 rounded-full
                                 font-heading text-xs tracking-widest uppercase
                                 transition-all duration-300 relative overflow-hidden
                                 disabled:opacity-30 disabled:cursor-not-allowed"
                      style={{
                        background:
                          status === 'sending'
                            ? 'var(--color-ink-muted)'
                            : 'var(--color-ink)',
                        color: 'white',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                      }}
                    >
                      {status === 'sending' ? (
                        <>
                          <motion.span
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                            className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                          />
                          投递中...
                        </>
                      ) : (
                        <>寄出 ✉</>
                      )}
                    </motion.button>
                  </motion.div>

                  {/* 错误提示 */}
                  <AnimatePresence>
                    {status === 'error' && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="text-center text-xs font-body py-2"
                        style={{ color: 'var(--color-accent)' }}
                      >
                        发送失败，请稍后再试。也可以直接发邮件给作者。
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* 信纸底部装饰 */}
          <div
            className="h-12 flex items-end justify-center pb-3 opacity-20"
            style={{
              borderTop: '1px solid rgba(0,0,0,0.04)',
              background: 'linear-gradient(to top, rgba(238,63,77,0.05), transparent)',
            }}
          >
            <span className="font-hand text-xs" style={{ color: 'var(--color-accent)' }}>
              Laotou Diary
            </span>
          </div>
        </div>
      </motion.div>
    </>
  );
}
