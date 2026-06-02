import { Tool, FAQItem } from '../types';

export const TOOLS_DATA: Tool[] = [
  // PDF TOOLS
  {
    id: 'pdf-compressor',
    name: 'PDF Compressor',
    description: 'Compress PDF files to make them smaller with optimal balanced quality settings.',
    category: 'pdf',
    icon: 'Percent',
    popular: true
  },
  {
    id: 'pdf-merger',
    name: 'PDF Merger',
    description: 'Merge multiple PDF files or custom templates into one single combined PDF document.',
    category: 'pdf',
    icon: 'Merge'
  },
  {
    id: 'pdf-splitter',
    name: 'PDF Splitter',
    description: 'Split PDF files into individual pages or specific customized page ranges.',
    category: 'pdf',
    icon: 'Scissors'
  },
  {
    id: 'jpg-to-pdf',
    name: 'JPG to PDF Converter',
    description: 'Convert and arrange JPG/PNG images into a unified, high-quality PDF page file.',
    category: 'pdf',
    icon: 'FileImage',
    popular: true
  },
  {
    id: 'pdf-to-jpg',
    name: 'PDF to JPG Extractor',
    description: 'Extract and download all pages or specific images inside a PDF as standard JPG files.',
    category: 'pdf',
    icon: 'ImagePlay'
  },

  // IMAGE TOOLS
  {
    id: 'image-compressor',
    name: 'Image Compressor',
    description: 'Reduce image file size with variable quality and direct visual pixel compression feedback.',
    category: 'image',
    icon: 'ImageDown',
    popular: true
  },
  {
    id: 'image-resizer',
    name: 'Image Resizer',
    description: 'Resize image dimensions in pixels or percentage ratio while keeping correct proportions.',
    category: 'image',
    icon: 'Scaling'
  },
  {
    id: 'image-cropper',
    name: 'Image Cropper',
    description: 'Crop and focus sections of your photos with clean customizable bounding grid handles.',
    category: 'image',
    icon: 'Crop'
  },
  {
    id: 'image-converter',
    name: 'Image Converter',
    description: 'Perform batch conversions between popular formats including PNG, JPG, JPEG, and WebP.',
    category: 'image',
    icon: 'RefreshCw'
  },
  {
    id: 'bg-remover',
    name: 'Chroma Background Remover',
    description: 'Remove background colors using intelligent client-side transparency keying.',
    category: 'image',
    icon: 'Eraser',
    popular: true
  },

  // TEXT TOOLS
  {
    id: 'word-counter',
    name: 'Word Counter',
    description: 'Count total words, sentences, reading time, and get detailed frequency feedback metrics.',
    category: 'text',
    icon: 'FileText'
  },
  {
    id: 'char-counter',
    name: 'Character Counter',
    description: 'Instantly count letters, symbols, digits, and line breaks with or without spaces.',
    category: 'text',
    icon: 'Baseline'
  },
  {
    id: 'case-converter',
    name: 'Case Converter',
    description: 'Quickly toggle text settings between uppercase, lowercase, sentence, title, or camelCase.',
    category: 'text',
    icon: 'CaseSensitive'
  },
  {
    id: 'lorem-generator',
    name: 'Lorem Ipsum Generator',
    description: 'Generate customizable placeholder dummy text in paragraphs, sentences, or standard lists.',
    category: 'text',
    icon: 'Binary'
  },
  {
    id: 'text-diff',
    name: 'Text Diff Checker',
    description: 'Compare two text entries side-by-side or inline to highlight additions and deletions.',
    category: 'text',
    icon: 'Diff'
  },

  // DEVELOPER TOOLS
  {
    id: 'json-formatter',
    name: 'JSON Formatter & Validator',
    description: 'Beautify JSON formats, check standard structure validity, minify, or preview as interactive trees.',
    category: 'dev',
    icon: 'Braces',
    popular: true
  },
  {
    id: 'base64-tool',
    name: 'Base64 Encoder/Decoder',
    description: 'Instantly encode plain text to Base64 formatting representation or reverse process.',
    category: 'dev',
    icon: 'ShieldAlert'
  },
  {
    id: 'url-tool',
    name: 'URL Encoder/Decoder',
    description: 'Safely encode or decode URL parameters and queries for safe browser web sharing.',
    category: 'dev',
    icon: 'Link2'
  },
  {
    id: 'password-generator',
    name: 'Secure Password Generator',
    description: 'Generate strong cryptographically random keys with entropy level rating grids.',
    category: 'dev',
    icon: 'KeyRound',
    popular: true
  },
  {
    id: 'qr-generator',
    name: 'QR Code Generator',
    description: 'Instantly design custom high-quality pixel QR codes for offline web links or text.',
    category: 'dev',
    icon: 'QrCode',
    popular: true
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    question: 'How does bachchooOS process my files and data?',
    answer: 'Every single tool on bachchooOS operates 100% locally inside your web browser. No files, documents, images, or text are ever uploaded to any external server. All processing runs via local sandboxed client-side JavaScript, ensuring maximum speed and complete privacy.'
  },
  {
    question: 'Are there any usage limits, hidden fees, or subscriptions?',
    answer: 'Absolutely not. bachchooOS is entirely free to use. There are no registration forms, no subscription fees, no premium tiers, and no daily usage limits. You get unrestricted access to all 20 powerful utilities.'
  },
  {
    question: 'Can I use these tools offline?',
    answer: 'Yes! Because all calculations and conversions occur inside your browser using standard client-side libraries, once the page loads, most utilities will remain fully functional even if you lose internet connection.'
  },
  {
    question: 'Are my converted PDFs or compressed files secure?',
    answer: 'Completely. Since zero bytes of your files are sent over the network to a third-party server, there is non-existent security exposure. Your sensitive PDFs, spreadsheets, passwords, and photos never leave your device.'
  },
  {
    question: 'Do I need any special knowledge or API keys?',
    answer: 'No. bachchooOS is built for everyone. The user interfaces are designed to be extremely intuitive, requiring just simple drag-and-drop or copy-paste inputs and one-click execution.'
  }
];
