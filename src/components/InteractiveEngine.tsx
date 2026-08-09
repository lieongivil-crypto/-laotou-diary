'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { InteractiveScript, InteractiveScene, InteractiveCharacter, InteractiveEnding } from '@/lib/interactive';

// ============ 类型定义 ============

interface AffectionRecord {
  zhang_affection: number;
  su_affection: number;
}

interface SaveData {
  sceneId: string;
  dialogueIndex: number;
  affection: AffectionRecord;
  timestamp: number;
}

interface DialogueHistoryItem {
  sceneId: string;
  speaker: string;
  text: string;
  character?: InteractiveCharacter;
}

// ============ 常量 ============

const TYPING_SPEED = 50; // ms per character
const SAVE_SLOTS = 3;
const STORAGE_KEY_PREFIX = 'interactive_save_';

// ============ 主组件 ============

export default function InteractiveEngine({ script }: { script: InteractiveScript }) {
  // 核心状态
  const [currentSceneId, setCurrentSceneId] = useState<string>(script.scenes[0].id);
  const [currentDialogueIndex, setCurrentDialogueIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showChoices, setShowChoices] = useState(false);
  const [affection, setAffection] = useState<AffectionRecord>({
    zhang_affection: 0,
    su_affection: 0,
  });

  // UI 状态
  const [showHistory, setShowHistory] = useState(false);
  const [showSaveMenu, setShowSaveMenu] = useState(false);
  const [showEnding, setShowEnding] = useState(false);
  const [currentEnding, setCurrentEnding] = useState<InteractiveEnding | null>(null);

  // 数据
  const [dialogueHistory, setDialogueHistory] = useState<DialogueHistoryItem[]>([]);
  const [saves, setSaves] = useState<SaveData[]>(() => loadAllSaves(script.id));

  // Refs
  const typingTimerRef = useRef<NodeJS.Timeout | null>(null);

  // 获取当前场景
  const currentScene = script.scenes.find(s => s.id === currentSceneId) || script.scenes[0];

  // 获取角色信息
  const getCharacter = useCallback((id: string): InteractiveCharacter | undefined => {
    return script.characters.find(c => c.id === id);
  }, [script.characters]);

  // 加载所有存档
  function loadAllSaves(scriptId: string): SaveData[] {
    const saves: SaveData[] = [];
    for (let i = 0; i < SAVE_SLOTS; i++) {
      try {
        const data = localStorage.getItem(`${STORAGE_KEY_PREFIX}${scriptId}_${i}`);
        if (data) {
          saves.push(JSON.parse(data));
        } else {
          saves.push({ sceneId: '', dialogueIndex: 0, affection: { zhang_affection: 0, su_affection: 0 }, timestamp: 0 });
        }
      } catch {
        saves.push({ sceneId: '', dialogueIndex: 0, affection: { zhang_affection: 0, su_affection: 0 }, timestamp: 0 });
      }
    }
    return saves;
  }

  // 保存存档
  const saveGame = useCallback((slot: number) => {
    const saveData: SaveData = {
      sceneId: currentSceneId,
      dialogueIndex: currentDialogueIndex,
      affection,
      timestamp: Date.now(),
    };

    localStorage.setItem(
      `${STORAGE_KEY_PREFIX}${script.id}_${slot}`,
      JSON.stringify(saveData)
    );

    const newSaves = [...saves];
    newSaves[slot] = saveData;
    setSaves(newSaves);
    setShowSaveMenu(false);
  }, [currentSceneId, currentDialogueIndex, affection, script.id, saves]);

  // 读取存档
  const loadGame = useCallback((slot: number) => {
    const save = saves[slot];
    if (!save.sceneId) return;

    setCurrentSceneId(save.sceneId);
    setCurrentDialogueIndex(save.dialogueIndex);
    setAffection(save.affection);
    setDisplayedText('');
    setShowChoices(false);
    setShowEnding(false);
    setDialogueHistory([]);
    setShowSaveMenu(false);
  }, [saves]);

  // 打字机效果
  const startTyping = useCallback((text: string) => {
    setIsTyping(true);
    setDisplayedText('');
    let index = 0;

    if (typingTimerRef.current) {
      clearInterval(typingTimerRef.current);
    }

    typingTimerRef.current = setInterval(() => {
      index++;
      setDisplayedText(text.slice(0, index));

      if (index >= text.length) {
        if (typingTimerRef.current) {
          clearInterval(typingTimerRef.current);
          typingTimerRef.current = null;
        }
        setIsTyping(false);
      }
    }, TYPING_SPEED);
  }, []);

  // 完成打字（立即显示全部）
  const skipTyping = useCallback(() => {
    if (typingTimerRef.current) {
      clearInterval(typingTimerRef.current);
      typingTimerRef.current = null;
    }

    const dialogues = currentScene.dialogues || [];
    if (currentDialogueIndex < dialogues.length) {
      setDisplayedText(dialogues[currentDialogueIndex].text);
      setIsTyping(false);
    }
  }, [currentDialogueIndex, currentScene.dialogues]);

  // 下一句对话 / 显示选项
  const advanceDialogue = useCallback(() => {
    const dialogues = currentScene.dialogues || [];

    // 如果正在打字，先完成打字
    if (isTyping) {
      skipTyping();
      return;
    }

    // 记录当前对话到历史
    if (currentDialogueIndex < dialogues.length) {
      const dialogue = dialogues[currentDialogueIndex];
      setDialogueHistory(prev => [
        ...prev,
        {
          sceneId: currentSceneId,
          speaker: dialogue.speaker,
          text: dialogue.text,
          character: getCharacter(dialogue.speaker),
        },
      ]);
    }

    // 检查是否有下一句对话
    if (currentDialogueIndex + 1 < dialogues.length) {
      setCurrentDialogueIndex(prev => prev + 1);
      setShowChoices(false);
    } else {
      // 对话结束，检查是否为结局场景
      if (currentScene.isEnding) {
        const ending = script.endings.find(e => e.id === currentScene.endingId);
        setCurrentEnding(ending || null);
        setShowEnding(true);
      } else {
        // 显示选项
        setShowChoices(true);
      }
    }
  }, [
    isTyping,
    skipTyping,
    currentDialogueIndex,
    currentScene,
    currentSceneId,
    getCharacter,
    script.endings,
  ]);

  // 选择选项
  const selectChoice = useCallback((choiceIndex: number) => {
    const choices = currentScene.choices || [];
    const choice = choices[choiceIndex];
    if (!choice) return;

    // 更新好感度
    if (choice.effects && Object.keys(choice.effects).length > 0) {
      setAffection(prev => ({
        ...prev,
        ...choice.effects,
      }));
    }

    // 自动存档
    const autoSave: SaveData = {
      sceneId: choice.next,
      dialogueIndex: 0,
      affection,
      timestamp: Date.now(),
    };
    localStorage.setItem(
      `${STORAGE_KEY_PREFIX}${script.id}_auto`,
      JSON.stringify(autoSave)
    );

    // 切换场景
    setCurrentSceneId(choice.next);
    setCurrentDialogueIndex(0);
    setDisplayedText('');
    setShowChoices(false);
    setShowEnding(false);
    setDialogueHistory([]);
  }, [currentScene, affection, script.id]);

  // 重新开始
  const restartGame = useCallback(() => {
    setCurrentSceneId(script.scenes[0].id);
    setCurrentDialogueIndex(0);
    setDisplayedText('');
    setAffection({ zhang_affection: 0, su_affection: 0 });
    setShowChoices(false);
    setShowEnding(false);
    setCurrentEnding(null);
    setDialogueHistory([]);
  }, [script.scenes]);

  // 当场景或对话索引变化时，启动打字机效果
  useEffect(() => {
    const dialogues = currentScene.dialogues || [];

    if (currentDialogueIndex < dialogues.length && !showChoices && !showEnding) {
      startTyping(dialogues[currentDialogueIndex].text);
    }

    return () => {
      if (typingTimerRef.current) {
        clearInterval(typingTimerRef.current);
      }
    };
  }, [currentSceneId, currentDialogueIndex, currentScene, showChoices, showEnding, startTyping]);

  // 获取当前对话信息
  const dialogues = currentScene.dialogues || [];
  const currentDialogue = dialogues[currentDialogueIndex];
  const currentCharacter = currentDialogue ? getCharacter(currentDialogue.speaker) : undefined;

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#0a0a14] font-body">
      {/* 背景层 */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSceneId}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          style={{
            background: `linear-gradient(135deg, ${currentScene.background.from} 0%, ${currentScene.background.to} 100%)`,
          }}
        />
      </AnimatePresence>

      {/* 角色层 */}
      <div className="absolute inset-0 flex items-end justify-center pb-48 pointer-events-none">
        <div className="flex gap-32">
          {script.characters.map(char => (
            <motion.div
              key={char.id}
              className="flex flex-col items-center gap-2"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              {/* 角色色块 */}
              <div
                className="w-28 h-36 rounded-lg flex items-center justify-center text-4xl shadow-2xl"
                style={{ backgroundColor: char.color + '40', border: `2px solid ${char.color}` }}
              >
                <span style={{ color: char.color }}>{char.symbol}</span>
              </div>
              {/* 角色名 */}
              <span
                className="text-sm px-3 py-1 rounded-full"
                style={{
                  backgroundColor: char.color + '30',
                  color: char.color,
                  border: `1px solid ${char.color}50`,
                }}
              >
                {char.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 旁白层 */}
      <AnimatePresence>
        {currentScene.narration && !showEnding && (
          <motion.div
            className="absolute top-20 left-0 right-0 flex justify-center px-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <p className="max-w-2xl text-center text-gray-300 text-base leading-relaxed italic">
              {currentScene.narration}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 对话框层 */}
      {!showEnding && (
        <motion.div
          className="absolute bottom-0 left-0 right-0 p-6"
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <div
            className="max-w-4xl mx-auto rounded-2xl backdrop-blur-xl border border-white/10 shadow-2xl cursor-pointer"
            style={{
              background: 'rgba(15, 15, 25, 0.85)',
            }}
            onClick={advanceDialogue}
          >
            {/* 对话框头部：角色名 + 自动按钮 */}
            <div className="flex items-center justify-between px-6 pt-4 pb-2">
              <div className="flex items-center gap-3">
                {currentCharacter && (
                  <>
                    <span className="text-2xl">{currentCharacter.avatar}</span>
                    <span
                      className="font-heading font-semibold text-lg"
                      style={{ color: currentCharacter.color }}
                    >
                      {currentCharacter.name}
                    </span>
                  </>
                )}
                {!currentCharacter && currentDialogue?.speaker === 'narrator' && (
                  <span className="font-heading font-semibold text-lg text-gray-400">旁白</span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500">{isTyping ? '点击跳过' : '点击继续'}</span>
              </div>
            </div>

            {/* 对话内容 */}
            <div className="px-6 pb-5 min-h-[80px] flex items-center">
              <p className="text-gray-200 text-lg leading-relaxed">
                {displayedText}
                {isTyping && <span className="animate-pulse ml-1">|</span>}
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* 选项层 */}
      <AnimatePresence>
        {showChoices && !showEnding && (
          <motion.div
            className="absolute bottom-24 left-0 right-0 flex justify-center px-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
          >
            <div className="flex flex-col gap-3 max-w-2xl w-full">
              {(currentScene.choices || []).map((choice, index) => {
                // 根据效果确定颜色
                const primaryEffect = Object.keys(choice.effects)[0];
                const colorChar = primaryEffect
                  ? getCharacter(primaryEffect.replace('_affection', ''))
                  : null;
                const btnColor = colorChar?.color || '#6366f1';

                return (
                  <motion.button
                    key={index}
                    className="group relative px-8 py-4 rounded-xl text-left font-medium text-white overflow-hidden transition-all duration-300 hover:scale-[1.02]"
                    style={{
                      backgroundColor: btnColor + '25',
                      border: `2px solid ${btnColor}50`,
                    }}
                    whileHover={{
                      borderColor: btnColor,
                      backgroundColor: btnColor + '40',
                    }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => selectChoice(index)}
                  >
                    <span className="relative z-10 text-lg">{choice.text}</span>
                    <motion.div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ backgroundColor: btnColor + '15' }}
                      initial={false}
                    />
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 结局展示层 */}
      <AnimatePresence>
        {showEnding && currentEnding && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-[#12121f] border border-white/10 rounded-3xl p-12 max-w-lg mx-4 text-center shadow-2xl"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, type: 'spring', damping: 20 }}
            >
              <div className="mb-6">
                <span className="text-6xl">✨</span>
              </div>
              <h2 className="font-heading text-3xl font-bold text-white mb-3">
                {currentEnding.name}
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                {currentEnding.description}
              </p>

              {/* 好感度统计 */}
              <div className="grid grid-cols-2 gap-4 mb-8 p-4 bg-white/5 rounded-xl">
                <div className="text-center">
                  <p className="text-sm text-gray-400 mb-1">张泽禹</p>
                  <p className="text-2xl font-bold" style={{ color: '#534AB7' }}>
                    {affection.zhang_affection}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-400 mb-1">苏新皓</p>
                  <p className="text-2xl font-bold" style={{ color: '#1D9E75' }}>
                    {affection.su_affection}
                  </p>
                </div>
              </div>

              <div className="flex gap-4 justify-center">
                <button
                  onClick={restartGame}
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-medium transition-colors"
                >
                  重新开始
                </button>
                <button
                  onClick={() => setShowEnding(false)}
                  className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl font-medium transition-colors"
                >
                  查看其他结局
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 状态栏 */}
      <div className="absolute top-0 left-0 right-0 z-40">
        <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-b from-black/50 to-transparent">
          {/* 左侧：返回 + 标题 */}
          <div className="flex items-center gap-4">
            <a
              href="/novel"
              className="text-gray-400 hover:text-white transition-colors flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              返回
            </a>
            <h1 className="font-heading text-lg font-semibold text-white">
              {script.title}
            </h1>
          </div>

          {/* 右侧：功能按钮 */}
          <div className="flex items-center gap-3">
            {/* BGM 按钮 */}
            <button className="p-2 text-gray-400 hover:text-white transition-colors" title="BGM">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
              </svg>
            </button>

            {/* 存档按钮 */}
            <button
              onClick={() => setShowSaveMenu(!showSaveMenu)}
              className="p-2 text-gray-400 hover:text-white transition-colors"
              title="存档/读档"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
              </svg>
            </button>

            {/* 历史记录按钮 */}
            <button
              onClick={() => setShowHistory(!showHistory)}
              className="p-2 text-gray-400 hover:text-white transition-colors"
              title="对话历史"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </button>

            {/* 设置按钮 */}
            <button className="p-2 text-gray-400 hover:text-white transition-colors" title="设置">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* 存档菜单 */}
      <AnimatePresence>
        {showSaveMenu && (
          <motion.div
            className="absolute inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowSaveMenu(false)}
          >
            <motion.div
              className="bg-[#12121f] border border-white/10 rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={e => e.stopPropagation()}
            >
              <h3 className="font-heading text-xl font-bold text-white mb-6">存档 / 读档</h3>

              <div className="space-y-3">
                {[...Array(SAVE_SLOTS)].map((_, i) => {
                  const save = saves[i];
                  const hasData = !!save.sceneId;

                  return (
                    <div
                      key={i}
                      className="flex items-center justify-between p-4 bg-white/5 rounded-xl"
                    >
                      <div className="flex-1">
                        <p className="text-white font-medium mb-1">
                          存档位 {i + 1}
                        </p>
                        {hasData ? (
                          <p className="text-sm text-gray-400">
                            {new Date(save.timestamp).toLocaleString('zh-CN')}
                          </p>
                        ) : (
                          <p className="text-sm text-gray-500">空</p>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => saveGame(i)}
                          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm rounded-lg transition-colors"
                        >
                          存档
                        </button>
                        {hasData && (
                          <button
                            onClick={() => loadGame(i)}
                            className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-sm rounded-lg transition-colors"
                          >
                            读档
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <button
                onClick={() => setShowSaveMenu(false)}
                className="mt-6 w-full py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-colors"
              >
                关闭
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 对话历史面板 */}
      <AnimatePresence>
        {showHistory && (
          <motion.div
            className="absolute inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowHistory(false)}
          >
            <motion.div
              className="bg-[#12121f] border border-white/10 rounded-2xl p-8 max-w-2xl w-full mx-4 max-h-[80vh] overflow-hidden flex flex-col shadow-2xl"
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 100, opacity: 0 }}
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-heading text-xl font-bold text-white">对话历史</h3>
                <button
                  onClick={() => setShowHistory(false)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-3 pr-2">
                {dialogueHistory.length === 0 ? (
                  <p className="text-center text-gray-500 py-8">暂无对话记录</p>
                ) : (
                  dialogueHistory.map((item, index) => (
                    <div
                      key={index}
                      className="p-4 bg-white/5 rounded-xl"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        {item.character && (
                          <>
                            <span>{item.character.avatar}</span>
                            <span
                              className="font-medium"
                              style={{ color: item.character.color }}
                            >
                              {item.character.name}
                            </span>
                          </>
                        )}
                        {item.speaker === 'narrator' && (
                          <span className="font-medium text-gray-400">旁白</span>
                        )}
                      </div>
                      <p className="text-gray-300 leading-relaxed">{item.text}</p>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 好感度指示器（可选显示） */}
      <div className="absolute top-20 right-6 z-30">
        <div className="flex gap-3">
          {script.characters.map(char => {
            const affectionKey = `${char.id}_affection` as keyof AffectionRecord;
            const value = affection[affectionKey] || 0;

            return (
              <div
                key={char.id}
                className="px-3 py-1.5 rounded-full text-xs font-medium backdrop-blur-sm border"
                style={{
                  backgroundColor: char.color + '20',
                  borderColor: char.color + '40',
                  color: char.color,
                }}
              >
                {char.avatar} {value}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
