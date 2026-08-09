import { Metadata } from 'next';
import { readInteractiveScript, getAllInteractiveSlugs } from '@/lib/interactive';
import InteractiveEngine from '@/components/InteractiveEngine';

interface InteractivePageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: InteractivePageProps): Promise<Metadata> {
  const script = readInteractiveScript(params.slug);

  if (!script) {
    return { title: '互动作品未找到' };
  }

  return {
    title: `${script.title} — 老头日记`,
    description: script.description,
  };
}

export async function generateStaticParams() {
  const slugs = getAllInteractiveSlugs();
  return slugs.map(slug => ({ slug }));
}

export default function InteractivePage({ params }: InteractivePageProps) {
  const script = readInteractiveScript(params.slug);

  if (!script) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0a14]">
        <div className="text-center text-gray-400">
          <p className="text-xl mb-2">作品未找到</p>
          <p className="text-sm">请检查 URL 是否正确</p>
        </div>
      </div>
    );
  }

  return <InteractiveEngine script={script} />;
}
