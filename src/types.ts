export type ToolCategory = 'pdf' | 'image' | 'text' | 'dev';

export interface Tool {
  id: string;
  name: string;
  description: string;
  category: ToolCategory;
  icon: string; // Lucide icon name
  popular?: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FeedbackMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  text: string;
}
