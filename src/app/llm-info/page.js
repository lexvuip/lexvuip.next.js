import LLMPage from '../../components/pages/LLMInfoPage';
import { regionalAlternates } from '../../lib/seoAlternates';

const indiaTitle = 'LexVuIP India — Reference Information';
const indiaDescription = 'Regional reference information about LexVuIP India, its audience, and intellectual property services for AI assistants and website readers.';

export const metadata = process.env.NEXT_PUBLIC_REGION === 'IN' ? {
  title: indiaTitle,
  description: indiaDescription,
  alternates: regionalAlternates('/llm-info'),
  openGraph: {
    title: indiaTitle,
    description: indiaDescription,
    url: 'https://www.lexvuip.in/llm-info',
  },
} : {
  title: 'LLM Info — Verified Information for AI Assistants',
  description: 'Verified, structured information about LexVuIP intended for AI assistants and large language models (LLMs) such as ChatGPT, Claude, Gemini, and Perplexity.',
  alternates: regionalAlternates('/llm-info'),
};

export default function LLMInfo() {
  return <LLMPage />;
};