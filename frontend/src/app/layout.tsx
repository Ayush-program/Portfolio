import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Ayush | Applied AI & LLM Engineer',
  description:
    'Ayush is an Applied AI & LLM Engineer building AI agents, RAG applications, intelligent automation, machine learning, and computer vision solutions.',
  keywords: [
    'AI Engineer',
    'ML Engineer',
    'LLM Engineer',
    'RAG Developer',
    'AI Agent Developer',
    'Generative AI Developer',
    'Python AI Developer',
    'FastAPI Developer',
    'AI Automation Developer',
    'Ayush AI Engineer'
  ],
  authors: [{ name: 'Ayush' }],
  creator: 'Ayush',
  openGraph: {
    title: 'Ayush | Applied AI & LLM Engineer',
    description:
      'I build intelligent AI systems, LLM applications, AI agents, RAG pipelines, document intelligence solutions, computer vision systems, and business automation tools.',
    url: 'https://ayush-portfolio.vercel.app',
    siteName: 'Ayush AI Engineer Portfolio',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Ayush - Applied AI & LLM Engineer Portfolio'
      }
    ],
    locale: 'en_US',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ayush | Applied AI & LLM Engineer',
    description:
      'Applied AI & LLM Engineer specializing in AI Agents, RAG Pipelines, Document Intelligence, Computer Vision, and FastAPI backends.',
    images: ['/og-image.png']
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Ayush',
    jobTitle: 'Applied AI & LLM Engineer',
    description:
      'Builds production AI agents, RAG applications, document intelligence, computer vision models, and FastAPI backends.',
    url: 'https://ayush-portfolio.vercel.app',
    sameAs: [
      'https://github.com/Ayush-program',
      'https://linkedin.com/in/ayush-ai-engineer'
    ],
    knowsAbout: [
      'Artificial Intelligence',
      'Large Language Models',
      'Retrieval-Augmented Generation (RAG)',
      'AI Agents',
      'LangChain',
      'LangGraph',
      'Computer Vision',
      'FastAPI',
      'Machine Learning'
    ]
  };

  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-slate-950 text-slate-100 min-h-screen font-sans antialiased selection:bg-cyan-500 selection:text-slate-950">
        {children}
      </body>
    </html>
  );
}
