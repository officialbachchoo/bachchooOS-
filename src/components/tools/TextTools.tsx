import React from 'react';
import { 
  FileText, Baseline, CaseSensitive, Binary, Diff, 
  Copy, Check, FileInput, Columns, Trash, RefreshCw, Hash, Download 
} from 'lucide-react';
import { Tool } from '../../types';

interface TextToolsProps {
  tool: Tool;
  addNotification: (text: string, type: 'success' | 'error' | 'info') => void;
  triggerConfetti: () => void;
}

export default function TextTools({ tool, addNotification, triggerConfetti }: TextToolsProps) {
  const [inputText, setInputText] = React.useState('');
  const [copied, setCopied] = React.useState(false);
  const [downloadClicked, setDownloadClicked] = React.useState(false);

  // 1. Text Diff Checker States
  const [originalText, setOriginalText] = React.useState('Enter some original draft text here for comparison.');
  const [revisedText, setRevisedText] = React.useState('Enter some revised final text here to find the differences.');
  const [diffResult, setDiffResult] = React.useState<{ type: 'equal' | 'added' | 'removed'; text: string }[]>([]);

  // 2. Lorem Ipsum Gen States
  const [loremType, setLoremType] = React.useState<'paragraphs' | 'sentences' | 'lists'>('paragraphs');
  const [loremQuantity, setLoremQuantity] = React.useState(3);

  // Clean states when tools change
  React.useEffect(() => {
    setInputText('');
    setCopied(false);
    setDownloadClicked(false);
  }, [tool.id]);

  React.useEffect(() => {
    setDownloadClicked(false);
  }, [inputText]);

  const copyToClipboard = (text: string) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopied(true);
    addNotification('Output copied to clipboard!', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadTextFile = () => {
    if (!inputText) {
      addNotification('Cannot download empty content. Please enter some text first!', 'error');
      return;
    }
    const isLorem = tool.id === 'lorem-generator';
    try {
      const blob = new Blob([inputText], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${tool.id}_output.txt`;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      setTimeout(() => {
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      }, 100);
      
      setDownloadClicked(true);
      addNotification(isLorem ? 'Dummy text download initiated!' : 'Text output download initiated!', 'success');
    } catch {
      addNotification('Error downloading file.', 'error');
    }
  };

  // 11. Word Counter metrics
  const getWordCountMetrics = () => {
    const text = inputText.trim();
    if (!text) {
      return { words: 0, sentences: 0, readingTime: 0, paragraphs: 0, frequency: [] as { word: string; count: number }[] };
    }

    const words = text.split(/\s+/).filter(Boolean);
    const sentences = text.split(/[.!?]+/).filter(Boolean);
    const paragraphs = text.split(/\n+/).filter(Boolean);
    
    // Average reading speed 200 wpm
    const readingTime = Math.ceil(words.length / 200);

    // Calculate word frequencies
    const freqMap: Record<string, number> = {};
    words.forEach(w => {
      const clean = w.toLowerCase().replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, '');
      if (clean && clean.length > 2) {
        freqMap[clean] = (freqMap[clean] || 0) + 1;
      }
    });
    const frequency = Object.entries(freqMap)
      .map(([word, count]) => ({ word, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    return { words: words.length, sentences: sentences.length, readingTime, paragraphs: paragraphs.length, frequency };
  };

  const metrics = getWordCountMetrics();

  // 12. Character Counter metrics
  const getCharCountMetrics = () => {
    const total = inputText.length;
    const noSpaces = inputText.replace(/\s+/g, '').length;
    const digits = (inputText.match(/\d/g) || []).length;
    const alphabets = (inputText.match(/[a-zA-Z]/g) || []).length;
    const special = total - noSpaces - digits - alphabets; // Approximations

    return { total, noSpaces, digits, alphabets, special: Math.max(0, total - (noSpaces + digits + alphabets)) };
  };

  const charMetrics = getCharCountMetrics();

  // 13. Case Converter Transformations
  const convertCase = (mode: 'upper' | 'lower' | 'title' | 'sentence' | 'camel' | 'kebab' | 'snake') => {
    if (!inputText) {
      addNotification('Please enter some text in the input area.', 'error');
      return;
    }

    let result = '';
    const text = inputText;

    switch (mode) {
      case 'upper':
        result = text.toUpperCase();
        break;
      case 'lower':
        result = text.toLowerCase();
        break;
      case 'title':
        result = text.replace(/\b\w/g, c => c.toUpperCase());
        break;
      case 'sentence':
        result = text.toLowerCase().replace(/(^\s*|[.!?]\s+)([a-z])/g, c => c.toUpperCase());
        break;
      case 'camel':
        result = text.toLowerCase()
          .replace(/[^a-zA-Z0-9]+(.)/g, (m, chr) => chr.toUpperCase());
        break;
      case 'kebab':
        result = text.toLowerCase()
          .replace(/[^a-zA-Z0-9]+/g, '-');
        break;
      case 'snake':
        result = text.toLowerCase()
          .replace(/[^a-zA-Z0-9]+/g, '_');
        break;
    }

    setInputText(result);
    addNotification(`Text transformed to ${mode.toUpperCase()}!`, 'success');
  };

  // 14. Lorem Ipsum Generation arrays
  const LOREM_WORDS = ['lorem', 'ipsum', 'dolor', 'sit', 'amet', 'consectetur', 'adipiscing', 'elit', 'sed', 'do', 'eiusmod', 'tempor', 'incididunt', 'ut', 'labore', 'et', 'dolore', 'magna', 'aliqua', 'ut', 'enim', 'ad', 'minim', 'veniam', 'quis', 'nostrud', 'exercitation', 'ullamco', 'laboris', 'nisi', 'ut', 'aliquip', 'ex', 'ea', 'commodo', 'consequat', 'duis', 'aute', 'irure', 'dolor', 'in', 'reprehenderit', 'in', 'voluptate', 'velit', 'esse', 'cillum', 'dolore', 'eu', 'fugiat', 'nulla', 'pariatur', 'excepteur', 'sint', 'occaecat', 'cupidatat', 'non', 'proident', 'sunt', 'in', 'culpa', 'qui', 'officia', 'deserunt', 'mollit', 'anim', 'id', 'est', 'laborum'];

  const generateLoremParagraph = () => {
    let p = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. ';
    const sentencesCount = Math.floor(Math.random() * 4) + 4;
    for (let s = 0; s < sentencesCount; s++) {
      const sentenceLen = Math.floor(Math.random() * 10) + 8;
      const sentenceArray: string[] = [];
      for (let w = 0; w < sentenceLen; w++) {
        const randWord = LOREM_WORDS[Math.floor(Math.random() * LOREM_WORDS.length)];
        sentenceArray.push(randWord);
      }
      const sentenceText = sentenceArray.join(' ');
      p += sentenceText.charAt(0).toUpperCase() + sentenceText.slice(1) + '. ';
    }
    return p;
  };

  const handleGenerateLorem = () => {
    let result = '';
    if (loremType === 'paragraphs') {
      const paragraphsArray: string[] = [];
      for (let i = 0; i < loremQuantity; i++) {
        paragraphsArray.push(generateLoremParagraph());
      }
      result = paragraphsArray.join('\n\n');
    } else if (loremType === 'sentences') {
      const sentencesArray: string[] = [];
      for (let i = 0; i < loremQuantity * 2; i++) {
        const sentenceLen = Math.floor(Math.random() * 8) + 6;
        const words: string[] = [];
        for (let w = 0; w < sentenceLen; w++) {
          words.push(LOREM_WORDS[Math.floor(Math.random() * LOREM_WORDS.length)]);
        }
        const st = words.join(' ');
        sentencesArray.push(st.charAt(0).toUpperCase() + st.slice(1) + '.');
      }
      result = sentencesArray.join(' ');
    } else {
      const listsArray: string[] = [];
      for (let i = 0; i < loremQuantity * 3; i++) {
        const itemLen = Math.floor(Math.random() * 4) + 3;
        const words: string[] = [];
        for (let w = 0; w < itemLen; w++) {
          words.push(LOREM_WORDS[Math.floor(Math.random() * LOREM_WORDS.length)]);
        }
        listsArray.push(`• ${words.join(' ').replace(/^\w/, c => c.toUpperCase())}`);
      }
      result = listsArray.join('\n');
    }

    setInputText(result);
    triggerConfetti();
    addNotification('Lorem Ipsum dummy text generated!', 'success');
  };

  // 15. Text Diff Checker calculation
  const compareTextDiff = () => {
    const origWords = originalText.split(/\s+/);
    const revWords = revisedText.split(/\s+/);
    
    // Very simple but responsive diff highlight solver
    const results: { type: 'equal' | 'added' | 'removed'; text: string }[] = [];
    const origSet = new Set(origWords);
    const revSet = new Set(revWords);

    origWords.forEach(word => {
      if (!revSet.has(word)) {
        results.push({ type: 'removed', text: word });
      } else {
        results.push({ type: 'equal', text: word });
      }
    });

    revWords.forEach(word => {
      if (!origSet.has(word)) {
        results.push({ type: 'added', text: word });
      }
    });

    setDiffResult(results);
    addNotification('Draft texts compared successfully!', 'success');
  };

  return (
    <div className="space-y-6" id={`text-workspace-${tool.id}`}>
      {/* Header */}
      <div className="flex flex-col gap-1.5 border-b border-gray-100 pb-5 dark:border-gray-800">
        <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
          {tool.id === 'word-counter' && <FileText className="h-5.5 w-5.5 text-blue-500" />}
          {tool.id === 'char-counter' && <Baseline className="h-5.5 w-5.5 text-blue-500" />}
          {tool.id === 'case-converter' && <CaseSensitive className="h-5.5 w-5.5 text-blue-500" />}
          {tool.id === 'lorem-generator' && <Binary className="h-5.5 w-5.5 text-blue-500" />}
          {tool.id === 'text-diff' && <Diff className="h-5.5 w-5.5 text-blue-500" />}
          <span>{tool.name} Workspace</span>
        </h3>
        <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-medium">
          In-browser text parsing. Zero characters are sent over the cellular or internet network.
        </p>
      </div>

      {tool.id === 'text-diff' ? (
        /* 15. Diff Checker Double Input Screen */
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5.5">
            <div className="flex flex-col gap-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-450 dark:text-gray-500 flex items-center gap-1.5 leading-none">
                <FileInput className="h-4 w-4" />
                <span>Original Version</span>
              </span>
              <textarea
                value={originalText}
                onChange={(e) => setOriginalText(e.target.value)}
                className="w-full h-44 p-4 rounded-2xl border border-gray-150 bg-gray-50/50 focus:bg-white text-sm focus:outline-hidden text-gray-800 dark:bg-gray-950 dark:text-gray-200 dark:border-gray-800"
                placeholder="Paste your original block to compare..."
              ></textarea>
            </div>

            <div className="flex flex-col gap-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-450 dark:text-gray-500 flex items-center gap-1.5 leading-none">
                <Columns className="h-4 w-4" />
                <span>Revised Version</span>
              </span>
              <textarea
                value={revisedText}
                onChange={(e) => setRevisedText(e.target.value)}
                className="w-full h-44 p-4 rounded-2xl border border-gray-150 bg-gray-50/50 focus:bg-white text-sm focus:outline-hidden text-gray-800 dark:bg-gray-950 dark:text-gray-200 dark:border-gray-800"
                placeholder="Paste your modified/edited revision here..."
              ></textarea>
            </div>
          </div>

          <button
            onClick={compareTextDiff}
            className="rounded-xl bg-blue-600 hover:bg-blue-550 text-white font-bold py-3 px-6 text-sm flex items-center gap-2 cursor-pointer transition shadow-md shadow-blue-500/10 active:scale-95"
            id="compare-diff-trigger"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Find Differences</span>
          </button>

          {diffResult.length > 0 && (
            <div className="border border-gray-150/80 bg-white rounded-2xl p-5 dark:border-gray-800 dark:bg-gray-950 animate-in zoom-in-95 duration-200">
              <h4 className="font-display font-semibold text-gray-850 dark:text-gray-200 text-sm mb-3">
                Comparison Highlight Result
              </h4>
              <div className="flex flex-wrap gap-[4px] p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-100/50 dark:border-gray-800/40 text-sm leading-relaxed max-h-80 overflow-y-auto">
                {diffResult.map((block, idx) => (
                  <span
                    key={idx}
                    className={`px-1 rounded-sm mx-[1px] ${
                      block.type === 'added'
                        ? 'bg-emerald-100 text-emerald-800 border-b border-emerald-300 dark:bg-emerald-950/40 dark:text-emerald-400'
                        : block.type === 'removed'
                        ? 'bg-rose-100 text-rose-800 line-through border-b border-rose-300 dark:bg-rose-950/40 dark:text-rose-400'
                        : 'text-gray-800 dark:text-gray-250'
                    }`}
                  >
                    {block.text}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-4 mt-3 text-xs font-medium text-gray-400/80 mb-1">
                <span className="flex items-center gap-1"><span className="h-3 w-3 rounded-full bg-emerald-400"></span> Added word</span>
                <span className="flex items-center gap-1"><span className="h-3 w-3 rounded-full bg-rose-400"></span> Removed word</span>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* GENERAL TEXT TOOL LAYOUTS (Counters, generators, etc.) */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
          
          <div className="lg:col-span-8 flex flex-col gap-4">
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={
                tool.id === 'lorem-generator'
                  ? 'Generate some dummy text from the configurations panel, or type yours here...'
                  : 'Type or copy-paste your content here. Results update in real-time below...'
              }
              className="w-full h-80 p-5 rounded-2xl border border-gray-150 bg-gray-50/50 focus:bg-white text-sm focus:outline-hidden text-gray-800 focus:ring-1 focus:ring-blue-500 dark:bg-gray-950 dark:text-gray-200 dark:border-gray-800"
              id="text-tool-textarea"
            />

             {/* Quick action utility buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => copyToClipboard(inputText)}
                disabled={!inputText}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-xs font-semibold hover:bg-gray-50 text-gray-700 disabled:opacity-50 dark:border-gray-800 dark:text-gray-300 dark:hover:bg-gray-900 cursor-pointer transition active:scale-95"
              >
                {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                <span>Copy Content</span>
              </button>
              <button
                onClick={downloadTextFile}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold border transition duration-150 cursor-pointer active:scale-95 ${
                  downloadClicked 
                    ? 'bg-black hover:bg-neutral-900 border-black text-white dark:bg-stone-900 dark:hover:bg-stone-800 dark:border-stone-800'
                    : 'bg-emerald-600 hover:bg-emerald-700 border-emerald-600 text-white shadow-sm'
                }`}
              >
                <Download className="h-4 w-4" />
                <span>Download (.txt)</span>
              </button>
              <button
                onClick={() => setInputText('')}
                disabled={!inputText}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-rose-100/70 text-xs font-semibold hover:bg-rose-50/30 text-rose-500 disabled:opacity-50 dark:border-gray-800 dark:hover:bg-rose-950/20 cursor-pointer transition active:scale-95"
              >
                <Trash className="h-4 w-4" />
                <span>Clear All</span>
              </button>
            </div>
          </div>

          {/* Right Configuration drawer side */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="border border-gray-150/70 bg-white rounded-2xl p-5 dark:border-gray-850 dark:bg-gray-950 flex flex-col gap-4">
              
              {/* 11. WORD COUNTER METRICS DISPLAY */}
              {tool.id === 'word-counter' && (
                <div className="flex flex-col gap-4">
                  <h4 className="font-display font-extrabold text-xs text-gray-400 uppercase tracking-widest leading-none">
                    Word Analytics Metrics
                  </h4>
                  <div className="grid grid-cols-2 gap-35">
                    <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-3 text-center border border-gray-100/40 dark:border-gray-800/10">
                      <div className="text-lg font-bold text-gray-800 dark:text-white font-mono">{metrics.words}</div>
                      <div className="text-[10px] text-gray-400 font-semibold uppercase">Total Words</div>
                    </div>
                    <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-3 text-center border border-gray-100/40 dark:border-gray-800/10">
                      <div className="text-lg font-bold text-gray-800 dark:text-white font-mono">{metrics.sentences}</div>
                      <div className="text-[10px] text-gray-400 font-semibold uppercase">Sentences</div>
                    </div>
                    <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-3 text-center border border-gray-100/40 dark:border-gray-800/10">
                      <div className="text-lg font-bold text-gray-800 dark:text-white font-mono">{metrics.paragraphs}</div>
                      <div className="text-[10px] text-gray-400 font-semibold uppercase">Paragraphs</div>
                    </div>
                    <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-3 text-center border border-gray-100/40 dark:border-gray-800/10">
                      <div className="text-lg font-bold text-gray-800 dark:text-white font-mono">{metrics.readingTime} min</div>
                      <div className="text-[10px] text-gray-400 font-semibold uppercase">Read Speed</div>
                    </div>
                  </div>

                  {metrics.frequency.length > 0 && (
                    <div className="border-t border-gray-100 dark:border-gray-800/50 pt-3.5 mt-2">
                      <div className="text-xs font-bold text-gray-450 dark:text-gray-500 uppercase tracking-wider mb-2">
                        Common Words Frequency
                      </div>
                      <div className="space-y-1.5">
                        {metrics.frequency.map((item, idx) => (
                          <div key={idx} className="flex justify-between items-center text-xs font-mono text-gray-600 dark:text-gray-400 bg-gray-50/50 p-2 rounded-lg">
                            <span className="font-semibold text-gray-850 dark:text-gray-300">{item.word}</span>
                            <span className="font-extrabold text-blue-600 bg-blue-50 dark:bg-blue-950/50 px-2 py-0.5 rounded-md text-[10px]">
                              {item.count}x
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* 12. CHARACTER COUNTER METRICS DISPLAY */}
              {tool.id === 'char-counter' && (
                <div className="flex flex-col gap-4">
                  <h4 className="font-display font-extrabold text-xs text-gray-400 uppercase tracking-widest leading-none">
                    Character Count Metrics
                  </h4>
                  <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-3.5 text-center border border-gray-100/30">
                    <div className="text-2xl font-bold text-blue-600 font-mono" id="char-total-display">{charMetrics.total}</div>
                    <div className="text-[10px] text-gray-400 font-bold uppercase mt-0.5">Total Characters</div>
                  </div>

                  <div className="space-y-2.5 mt-1.5">
                    {[
                      { label: 'Excluding whitespace spaces', val: charMetrics.noSpaces },
                      { label: 'Alphabet Letters (a-z)', val: charMetrics.alphabets },
                      { label: 'Digits & Numbers (0-9)', val: charMetrics.digits },
                      { label: 'Special symbol marks', val: charMetrics.special },
                    ].map((row, idx) => (
                      <div key={idx} className="flex justify-between items-center text-xs font-medium border-b border-gray-100/50 pb-1.5 dark:border-gray-800/20">
                        <span className="text-gray-500 dark:text-gray-450">{row.label}</span>
                        <span className="font-bold text-gray-850 dark:text-gray-250 font-mono tracking-wide">{row.val}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 13. CASE CONVERTER TRANSFORM BUTTONS */}
              {tool.id === 'case-converter' && (
                <div className="flex flex-col gap-3">
                  <h4 className="font-display font-extrabold text-xs text-gray-400 uppercase tracking-widest leading-none mb-1">
                    Convert Case Formats
                  </h4>
                  {[
                    { label: 'UPPERCASE', mode: 'upper' as const },
                    { label: 'lowercase', mode: 'lower' as const },
                    { label: 'Sentence Case', mode: 'sentence' as const },
                    { label: 'Title Case', mode: 'title' as const },
                    { label: 'camelCase', mode: 'camel' as const },
                    { label: 'kebab-case', mode: 'kebab' as const },
                    { label: 'snake_case', mode: 'snake' as const },
                  ].map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => convertCase(item.mode)}
                      className="w-full text-left px-4 py-2.5 rounded-xl border border-gray-150 text-xs font-semibold hover:bg-gray-50 dark:border-gray-800 text-gray-700 dark:text-gray-300 dark:hover:bg-gray-900 flex items-center justify-between cursor-pointer active:scale-98 transition-all"
                    >
                      <span>{item.label}</span>
                      <Hash className="h-3.5 w-3.5 text-gray-400" />
                    </button>
                  ))}
                </div>
              )}

              {/* 14. LOREM IPSUM GENERATOR CONTROLS */}
              {tool.id === 'lorem-generator' && (
                <div className="flex flex-col gap-4">
                  <h4 className="font-display font-extrabold text-xs text-gray-400 uppercase tracking-widest leading-none">
                    Lorem Configuration Specs
                  </h4>

                  <div className="flex flex-col gap-2">
                    <span className="text-xs font-semibold text-gray-500">Output Node Type</span>
                    <div className="grid grid-cols-3 gap-1.5">
                      {(['paragraphs', 'sentences', 'lists'] as const).map((type) => (
                        <button
                          key={type}
                          onClick={() => setLoremType(type)}
                          className={`py-2 rounded-xl text-xs font-bold capitalize transition ${
                            loremType === type
                              ? 'bg-blue-600 text-white'
                              : 'bg-gray-50 text-gray-650 hover:bg-gray-100 border border-gray-150 dark:bg-gray-900 dark:text-gray-350 dark:border-gray-800'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <div className="flex justify-between text-xs font-semibold text-gray-500">
                      <span>Total quantity:</span>
                      <span className="text-blue-600 font-extrabold">{loremQuantity}</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="15"
                      value={loremQuantity}
                      onChange={(e) => setLoremQuantity(parseInt(e.target.value))}
                      className="w-full accent-blue-600"
                    />
                  </div>

                  <button
                    onClick={handleGenerateLorem}
                    className="w-full rounded-xl bg-blue-600 hover:bg-blue-550 text-white font-bold py-3 text-sm transition-all shadow-md shadow-blue-500/10 cursor-pointer active:scale-95"
                  >
                    Generate Text
                  </button>
                </div>
              )}

            </div>
          </div>

        </div>
      )}
    </div>
  );
}
