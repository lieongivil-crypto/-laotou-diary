import fs from 'fs';
import path from 'path';

const INTERACTIVE_ROOT = path.join(process.cwd(), 'content', 'interactive');

export interface InteractiveCharacter {
  id: string;
  name: string;
  color: string;
  symbol: string;
  avatar: string;
}

export interface InteractiveChoice {
  text: string;
  next: string;
  effects: Record<string, number>;
}

export interface InteractiveDialogue {
  speaker: string;
  text: string;
}

export interface InteractiveScene {
  id: string;
  background: {
    type: 'gradient';
    from: string;
    to: string;
  };
  bgm?: string;
  narration?: string;
  dialogues?: InteractiveDialogue[];
  choices?: InteractiveChoice[];
  isEnding?: boolean;
  endingId?: string;
}

export interface InteractiveEnding {
  id: string;
  name: string;
  description: string;
}

export interface InteractiveScript {
  id: string;
  title: string;
  basedOn: string;
  description: string;
  characters: InteractiveCharacter[];
  scenes: InteractiveScene[];
  endings: InteractiveEnding[];
}

/**
 * 读取互动脚本
 */
export function readInteractiveScript(slug: string): InteractiveScript | null {
  const scriptPath = path.join(INTERACTIVE_ROOT, slug, 'script.json');

  if (!fs.existsSync(scriptPath)) return null;

  try {
    const content = fs.readFileSync(scriptPath, 'utf-8');
    return JSON.parse(content) as InteractiveScript;
  } catch {
    return null;
  }
}

/**
 * 获取所有互动作品的 slug（用于 SSG generateStaticParams）
 */
export function getAllInteractiveSlugs(): string[] {
  if (!fs.existsSync(INTERACTIVE_ROOT)) return [];

  return fs.readdirSync(INTERACTIVE_ROOT, { withFileTypes: true })
    .filter(d => d.isDirectory())
    .map(d => d.name);
}
