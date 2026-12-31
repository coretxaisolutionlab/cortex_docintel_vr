export type ToolItem = {
  title: string;
  description: string;
  category: string;
  icon: string;
  href: string;
};

export const tools: ToolItem[] = [
  {
    title: "PDF Summarizer",
    description: "Summarize long documents into concise notes.",
    category: "Writing",
    icon: "📄",
    href: "/summarizer",
  },
  {
    title: "Chat with PDF",
    description: "Ask questions about your documents.",
    category: "AI Chat",
    icon: "💬",
    href: "/chat",
  },
  {
    title: "Data Extraction",
    description: "Extract useful information from documents.",
    category: "Analysis",
    icon: "📊",
    href: "/extraction",
  },
  {
    title: "Document Comparison",
    description: "Compare documents and identify differences.",
    category: "Analysis",
    icon: "📑",
    href: "/compare",
  },
  {
    title: "Key Points Generator",
    description: "Find important points from study material.",
    category: "Study",
    icon: "🎯",
    href: "/tools/key-points",
  },
  {
    title: "AI Flashcards",
    description: "Create flashcards from documents.",
    category: "Study",
    icon: "🗂️",
    href: "/tools/flashcards",
  },
  {
    title: "AI Quiz Generator",
    description: "Generate quizzes from documents.",
    category: "Study",
    icon: "🧠",
    href: "/tools/quiz",
  },
  {
    title: "PDF Splitter",
    description: "Split PDF files into separate documents right in your browser.",
    category: "PDF Tools",
    icon: "✂️",
    href: "/split-pdf",
  },
];

export const toolCategories = [
  "All Tools",
  "Writing",
  "AI Chat",
  "Analysis",
  "Study",
  "PDF Tools",
];
