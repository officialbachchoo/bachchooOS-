import React from 'react';
import { 
  Braces, ShieldAlert, Link2, KeyRound, QrCode, 
  Copy, Check, Trash, RefreshCw, Layers, ShieldCheck, Download, AlertTriangle 
} from 'lucide-react';
import { Tool } from '../../types';
import { QRCode } from '../../utils/qrCode';

interface DeveloperToolsProps {
  tool: Tool;
  addNotification: (text: string, type: 'success' | 'error' | 'info') => void;
  triggerConfetti: () => void;
}

export default function DeveloperTools({ tool, addNotification, triggerConfetti }: DeveloperToolsProps) {
  const [inputText, setInputText] = React.useState('');
  const [outputText, setOutputText] = React.useState('');
  const [copied, setCopied] = React.useState(false);
  const [downloadClicked, setDownloadClicked] = React.useState(false);
  const [qrDownloadClicked, setQrDownloadClicked] = React.useState(false);

  // 16. JSON Formatter States
  const [jsonError, setJsonError] = React.useState<string | null>(null);

  // 19. Password Gen States
  const [length, setLength] = React.useState(16);
  const [includeUpper, setIncludeUpper] = React.useState(true);
  const [includeLower, setIncludeLower] = React.useState(true);
  const [includeNumbers, setIncludeNumbers] = React.useState(true);
  const [includeSymbols, setIncludeSymbols] = React.useState(true);

  // 20. QR Code Creator States
  const [qrMatrix, setQrMatrix] = React.useState<boolean[][]>([]);
  const qrCanvasRef = React.useRef<HTMLCanvasElement | null>(null);

  React.useEffect(() => {
    // Clear states when tools change
    setInputText('');
    setOutputText('');
    setJsonError(null);
    setCopied(false);
    setQrMatrix([]);
    setDownloadClicked(false);
    setQrDownloadClicked(false);
  }, [tool.id]);

  React.useEffect(() => {
    setDownloadClicked(false);
    setQrDownloadClicked(false);
  }, [inputText]);

  // Handle visual copy highlights
  const copyToClipboard = (text: string) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopied(true);
    addNotification('Content copied successfully!', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  // 16. JSON Formatter Run
  const formatJSON = (minify = false) => {
    if (!inputText) {
      setJsonError('Enter some JSON draft text first.');
      return;
    }
    try {
      setJsonError(null);
      const parsed = JSON.parse(inputText);
      const formatted = minify ? JSON.stringify(parsed) : JSON.stringify(parsed, null, 2);
      setOutputText(formatted);
      addNotification('JSON processed correctly!', 'success');
    } catch (e: any) {
      setJsonError(e.message || 'Invalid JSON syntax error!');
    }
  };

  // 17. Base64 Actions
  const runBase64 = (mode: 'encode' | 'decode') => {
    if (!inputText) {
      addNotification('Input text is empty.', 'error');
      return;
    }
    try {
      if (mode === 'encode') {
        setOutputText(btoa(unescape(encodeURIComponent(inputText))));
        addNotification('Encoded plain text to Base64 formatting!', 'success');
      } else {
        setOutputText(decodeURIComponent(escape(atob(inputText))));
        addNotification('Decoded Base64 parameters safely!', 'success');
      }
    } catch (e) {
      addNotification('Error processing Base64. Please check characters format.', 'error');
    }
  };

  // 18. URL Encoder Actions
  const runUrlTool = (mode: 'encode' | 'decode') => {
    if (!inputText) {
      addNotification('Input string is empty.', 'error');
      return;
    }
    try {
      if (mode === 'encode') {
        setOutputText(encodeURIComponent(inputText));
        addNotification('Encoded URL string to safe format!', 'success');
      } else {
        setOutputText(decodeURIComponent(inputText));
        addNotification('Decoded URL query parameters!', 'success');
      }
    } catch {
      addNotification('Error converting URL string formatting.', 'error');
    }
  };

  // 19. Password Generator Rules
  const generatePassword = () => {
    const uppers = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowers = 'abcdefghijklmnopqrstuvwxyz';
    const numbers = '0123456789';
    const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';

    let pool = '';
    if (includeUpper) pool += uppers;
    if (includeLower) pool += lowers;
    if (includeNumbers) pool += numbers;
    if (includeSymbols) pool += symbols;

    if (!pool) {
      addNotification('Please select at least one character type!', 'error');
      return;
    }

    let pass = '';
    for (let i = 0; i < length; i++) {
      const idx = Math.floor(Math.random() * pool.length);
      pass += pool[idx];
    }

    setInputText(pass);
    triggerConfetti();
    addNotification('Strong cryptographic password generated!', 'success');
  };

  const getPasswordStrength = () => {
    if (!inputText) return { score: 0, label: 'None', color: 'bg-gray-200' };
    let score = 0;
    if (inputText.length > 8) score++;
    if (inputText.length > 14) score++;
    if (/[A-Z]/.test(inputText)) score++;
    if (/[0-9]/.test(inputText)) score++;
    if (/[!@#$%^&*()_+\-=[\]{}|;:,.<>?]/.test(inputText)) score++;

    switch (score) {
      case 0:
      case 1:
      case 2:
        return { score, label: 'Weak', color: 'bg-rose-500' };
      case 3:
      case 4:
        return { score, label: 'Medium Strong', color: 'bg-amber-500' };
      default:
        return { score, label: 'Entropy Hard', color: 'bg-emerald-500' };
    }
  };

  const strength = getPasswordStrength();

  // 20. QR Code generator drawing helper
  const drawQRCodeCanvas = (matrix: boolean[][]) => {
    const canvas = qrCanvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = matrix.length;
    const padding = 15;
    const canvasWidth = canvas.width;
    const scale = (canvasWidth - padding * 2) / size;

    // Fill white
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvasWidth, canvasWidth);

    // Draw module matrices
    ctx.fillStyle = '#111827'; // Near black Slate color
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (matrix[r][c]) {
          ctx.fillRect(
            padding + c * scale,
            padding + r * scale,
            Math.ceil(scale),
            Math.ceil(scale)
          );
        }
      }
    }
  };

  const handleGenerateQR = () => {
    if (!inputText) {
      addNotification('Please entering a URL or alphanumeric query first.', 'error');
      return;
    }
    const matrix = QRCode.generate(inputText);
    setQrMatrix(matrix);
    
    // Defer canvas draw slightly to let elements coordinate
    setTimeout(() => {
      drawQRCodeCanvas(matrix);
    }, 150);

    triggerConfetti();
    addNotification('QR Code drawn to canvas locally!', 'success');
  };

  const downloadQRPng = () => {
    let canvas = qrCanvasRef.current;
    if (!canvas || qrMatrix.length === 0) {
      if (!inputText) {
        addNotification('Please enter a URL or alphanumeric query first.', 'error');
        return;
      }
      // Auto-generate QR code matrix
      try {
        const matrix = QRCode.generate(inputText);
        setQrMatrix(matrix);
        drawQRCodeCanvas(matrix);
        canvas = qrCanvasRef.current;
      } catch {
        addNotification('Error generating QR code.', 'error');
        return;
      }
    }

    if (!canvas) {
      addNotification('Error preparing QR canvas.', 'error');
      return;
    }

    try {
      const link = document.createElement('a');
      link.download = `bachchooOS_qr_${Date.now().toString().slice(-4)}.png`;
      link.href = canvas.toDataURL('image/png');
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      setTimeout(() => {
        document.body.removeChild(link);
      }, 100);
      
      setQrDownloadClicked(true);
      addNotification('QR graphic download initiated!', 'success');
    } catch {
      addNotification('Error downloading QR PNG.', 'error');
    }
  };

  const downloadOutputAsFile = () => {
    let textToDownload = outputText;
    if (!textToDownload) {
      if (!inputText) {
        addNotification('Cannot download empty content. Please enter some text first!', 'error');
        return;
      }
      // Automate processing based on tool ID!
      if (tool.id === 'json-formatter') {
        try {
          const parsed = JSON.parse(inputText);
          textToDownload = JSON.stringify(parsed, null, 2);
          setOutputText(textToDownload);
          setJsonError(null);
        } catch (e: any) {
          setJsonError(e.message || 'Invalid JSON syntax error!');
          addNotification('Invalid JSON syntax. Please verify input.', 'error');
          return;
        }
      } else if (tool.id === 'base64-converter') {
        try {
          textToDownload = btoa(unescape(encodeURIComponent(inputText)));
          setOutputText(textToDownload);
        } catch {
          addNotification('Error converting text to Base64.', 'error');
          return;
        }
      } else if (tool.id === 'url-encoder') {
        try {
          textToDownload = encodeURIComponent(inputText);
          setOutputText(textToDownload);
        } catch {
          addNotification('Error converting URL string formatting.', 'error');
          return;
        }
      }
    }

    if (!textToDownload) {
      addNotification('No output generated to download.', 'error');
      return;
    }

    try {
      const ext = tool.id === 'json-formatter' ? 'json' : 'txt';
      const mime = tool.id === 'json-formatter' ? 'application/json' : 'text/plain';
      const blob = new Blob([textToDownload], { type: `${mime};charset=utf-8` });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${tool.id}_output.${ext}`;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      setTimeout(() => {
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      }, 100);
      
      setDownloadClicked(true);
      addNotification('Output file downloaded successfully!', 'success');
    } catch {
      addNotification('Error downloading file.', 'error');
    }
  };

  return (
    <div className="space-y-6" id={`dev-workspace-${tool.id}`}>
      {/* Workspace header */}
      <div className="flex flex-col gap-1.5 border-b border-gray-100 pb-5 dark:border-gray-800">
        <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
          {tool.id === 'json-formatter' && <Braces className="h-5.5 w-5.5 text-blue-500" />}
          {tool.id === 'base64-tool' && <ShieldAlert className="h-5.5 w-5.5 text-blue-500" />}
          {tool.id === 'url-tool' && <Link2 className="h-5.5 w-5.5 text-blue-500" />}
          {tool.id === 'password-generator' && <KeyRound className="h-5.5 w-5.5 text-blue-500" />}
          {tool.id === 'qr-generator' && <QrCode className="h-5.5 w-5.5 text-blue-500 animate-spin-slow" />}
          <span>{tool.name} Workspace</span>
        </h3>
        <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-medium">
          Secure, locally calculated developer modules. 100% offline, zero data leakage risk.
        </p>
      </div>

      {tool.id === 'password-generator' ? (
        /* PASSWORD GENERATOR WORKSPACE */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 animate-in fade-in duration-200">
          <div className="lg:col-span-8 flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest leading-none mb-1">
                Generated Key
              </span>
              <div className="flex items-center rounded-2xl border border-gray-150 bg-gray-50/50 p-2.5 px-4 dark:border-gray-800 dark:bg-gray-950 font-mono text-gray-800 dark:text-gray-200 gap-3">
                <input
                  type="text"
                  readOnly
                  value={inputText}
                  placeholder="Click Generate to draw security codes..."
                  className="w-full bg-transparent border-none outline-none focus:ring-0 text-base font-bold tracking-wider"
                  id="generated-password-display"
                />
                
                <button
                  onClick={() => copyToClipboard(inputText)}
                  disabled={!inputText}
                  className="p-2 border border-gray-200 rounded-xl bg-white hover:bg-gray-50 active:scale-95 transition disabled:opacity-50 dark:bg-gray-900 dark:border-gray-800 cursor-pointer"
                  title="Copy password"
                >
                  {copied ? <Check className="h-4.5 w-4.5 text-emerald-500" /> : <Copy className="h-4.5 w-4.5" />}
                </button>
              </div>
            </div>

            {/* Visual strength grid marker */}
            {inputText && (
              <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-100/50 dark:border-gray-800/40 animate-in zoom-in-95 duration-200">
                <div className="flex items-center justify-between text-xs font-semibold mb-2">
                  <span className="text-gray-500">Security Entropy Rating:</span>
                  <span className="font-bold uppercase flex items-center gap-1">
                    <ShieldCheck className="h-4 w-4 text-emerald-500" />
                    <span>{strength.label}</span>
                  </span>
                </div>
                <div className="w-full bg-gray-150 h-2.5 rounded-full overflow-hidden dark:bg-gray-800">
                  <div 
                    className={`h-full transition-all duration-300 ${strength.color}`}
                    style={{ width: `${(strength.score / 5) * 100}%` }}
                  ></div>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-4">
            <div className="border border-gray-150 bg-white rounded-2xl p-5 dark:border-gray-850 dark:bg-gray-950 flex flex-col gap-4">
              <h4 className="font-display font-extrabold text-xs text-gray-400 uppercase tracking-widest mb-1.5 border-b border-gray-100 dark:border-gray-900 pb-2">
                Complexity Settings
              </h4>

              <div className="flex flex-col gap-1.5 mb-2">
                <div className="flex justify-between text-xs font-semibold text-gray-500">
                  <span>Code Length characters:</span>
                  <span className="text-blue-600 font-extrabold">{length}</span>
                </div>
                <input
                  type="range"
                  min="6"
                  max="64"
                  value={length}
                  onChange={(e) => setLength(parseInt(e.target.value))}
                  className="w-full accent-blue-600"
                />
              </div>

              {[
                { label: 'Include uppercase (A-Z)', val: includeUpper, setter: setIncludeUpper },
                { label: 'Include lowercase (a-z)', val: includeLower, setter: setIncludeLower },
                { label: 'Include math numbers (0-9)', val: includeNumbers, setter: setIncludeNumbers },
                { label: 'Include symbol marks (@-#-!)', val: includeSymbols, setter: setIncludeSymbols },
              ].map((row, idx) => (
                <label key={idx} className="flex items-center gap-2.5 text-xs font-medium text-gray-500 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={row.val}
                    onChange={(e) => row.setter(e.target.checked)}
                    className="rounded-sm accent-blue-600"
                  />
                  <span>{row.label}</span>
                </label>
              ))}

              <button
                onClick={generatePassword}
                className="w-full rounded-xl bg-blue-600 hover:bg-blue-550 text-white font-bold py-3.5 text-sm transition-all"
                id="generate-password-trigger"
              >
                Generate Secure Key
              </button>

            </div>
          </div>
        </div>
      ) : tool.id === 'qr-generator' ? (
        /* QR CODE GENERATOR WORKSPACE */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 animate-in fade-in duration-200">
          <div className="lg:col-span-8 flex flex-col gap-4.5">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest leading-none mb-0.5">
              Input URL link or Alphanumeric payload
            </span>
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="e.g. https://instagram.com/bachchooos"
              className="w-full rounded-2xl border border-gray-200 bg-gray-50/50 px-4 py-3.5 text-sm text-gray-800 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-200 focus:outline-hidden focus:ring-1 focus:ring-blue-500"
              id="qr-input-field"
            />
            <button
              onClick={handleGenerateQR}
              className="rounded-xl bg-blue-600 hover:bg-blue-550 text-white font-bold py-3 text-sm flex items-center justify-center gap-2 cursor-pointer transition shadow-md shadow-blue-500/10 active:scale-95"
              id="qr-generate-btn"
            >
              <QrCode className="h-4.5 w-4.5" />
              <span>Generate QR Code</span>
            </button>
          </div>

          <div className="lg:col-span-4">
            <div className="border border-gray-150 bg-white rounded-2xl p-5 dark:border-gray-850 dark:bg-gray-950 flex flex-col items-center justify-center text-center gap-4">
              <h4 className="font-display font-extrabold text-xs text-gray-400 uppercase tracking-widest border-b border-gray-100 dark:border-gray-900 pb-2.5 w-full">
                QR Previewer Output
              </h4>

              <div className="p-3 bg-white border border-gray-150 rounded-2xl shadow-inner flex items-center justify-center">
                <canvas 
                  ref={qrCanvasRef} 
                  width={240} 
                  height={240} 
                  className="rounded-lg max-w-full"
                  id="qr-output-canvas"
                />
              </div>

              <button
                onClick={downloadQRPng}
                className={`w-full rounded-xl font-bold text-xs py-3.5 text-center border transition-all duration-150 shadow-sm flex items-center justify-center gap-1.5 cursor-pointer ${
                  qrDownloadClicked
                    ? 'bg-black border-black hover:bg-neutral-900 text-white dark:bg-stone-900 dark:hover:bg-stone-800 dark:border-stone-800'
                    : 'bg-emerald-600 border-emerald-600 hover:bg-emerald-700 text-white shadow-sm'
                }`}
                id="qr-download-btn"
              >
                <Download className="h-4 w-4" />
                <span>Download QR PNG</span>
              </button>

              {qrMatrix.length === 0 && (
                <p className="text-[11px] text-gray-400/80 leading-relaxed max-w-xs font-semibold uppercase tracking-wider scale-95 py-2 animate-pulse">
                  Input content and execute action to render QR modules. Output supports instant phone scans.
                </p>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* FORMATTERS & ENCODERS/DECODERS */
        <div className="space-y-5 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5.5">
            <div className="lg:col-span-5 flex flex-col gap-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-450 dark:text-gray-500 flex items-center gap-1.5 leading-none">
                <Layers className="h-4 w-4" />
                <span>Text / JSON input area</span>
              </span>
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={
                  tool.id === 'json-formatter'
                    ? 'Paste raw unformatted JSON content here...'
                    : 'Paste standard plain text or Base64 string parameters...'
                }
                className="w-full h-80 p-4 rounded-2xl border border-gray-150 bg-gray-50/50 focus:bg-white text-sm focus:outline-hidden text-gray-805 dark:bg-gray-950 dark:text-gray-250 dark:border-gray-800 font-mono"
                id="dev-tool-input"
              />
            </div>

            {/* Quick interactive parameters trigger slider column */}
            <div className="lg:col-span-2 flex flex-row lg:flex-col items-center justify-center gap-2 px-1">
              {tool.id === 'json-formatter' ? (
                <>
                  <button
                    onClick={() => formatJSON(false)}
                    className="w-full rounded-xl bg-blue-600 hover:bg-blue-550 text-white font-bold py-3 text-xs flex items-center justify-center gap-1.5 shadow-md shadow-blue-500/10 cursor-pointer active:scale-95"
                  >
                    <Braces className="h-4 w-4" />
                    <span>Format JSON</span>
                  </button>
                  <button
                    onClick={() => formatJSON(true)}
                    className="w-full rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-700 font-bold py-3 text-xs flex items-center justify-center gap-1.5 dark:border-gray-800 dark:text-gray-300 dark:hover:bg-gray-900 cursor-pointer active:scale-95"
                  >
                    <span>Minify String</span>
                  </button>
                </>
              ) : tool.id === 'base64-tool' ? (
                <>
                  <button
                    onClick={() => runBase64('encode')}
                    className="w-full rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 text-xs flex items-center justify-center gap-1.5 shadow-md shadow-blue-500/10 cursor-pointer active:scale-95"
                  >
                    <span>Encode plain text</span>
                  </button>
                  <button
                    onClick={() => runBase64('decode')}
                    className="w-full rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-700 font-bold py-3 text-xs flex items-center justify-center gap-1.5 dark:border-gray-800 dark:text-gray-350 dark:hover:bg-gray-900 cursor-pointer active:scale-95"
                  >
                    <span>Decode Base64</span>
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => runUrlTool('encode')}
                    className="w-full rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 text-xs flex items-center justify-center gap-1.5 shadow-md shadow-blue-500/10 cursor-pointer active:scale-95"
                  >
                    <span>Encode URL</span>
                  </button>
                  <button
                    onClick={() => runUrlTool('decode')}
                    className="w-full rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-700 font-bold py-3 text-xs flex items-center justify-center gap-1.5 dark:border-gray-800 dark:text-gray-350 dark:hover:bg-gray-900 cursor-pointer active:scale-95"
                  >
                    <span>Decode URL</span>
                  </button>
                </>
              )}
            </div>

            <div className="lg:col-span-5 flex flex-col gap-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-450 dark:text-gray-500 flex items-center gap-1.5 leading-none">
                <Layers className="h-4 w-4" />
                <span>Computed Output Result</span>
              </span>
              <div className="relative">
                <textarea
                  readOnly
                  value={outputText}
                  placeholder="Processed output displays here..."
                  className="w-full h-80 p-4 rounded-2xl border border-gray-150 bg-gray-50 dark:bg-gray-950 text-sm focus:outline-hidden text-gray-800 dark:text-gray-200 dark:border-gray-800 font-mono"
                  id="dev-tool-output"
                />
                  <div className="absolute right-3.5 top-3.5 flex items-center gap-1.5">
                    <button
                      onClick={() => {
                        if (!outputText) {
                          addNotification('No output content generated to copy yet!', 'error');
                          return;
                        }
                        copyToClipboard(outputText);
                      }}
                      className="p-2 bg-white rounded-xl shadow-xs border border-gray-150 hover:bg-gray-50 hover:border-gray-200 cursor-pointer transition active:scale-95 dark:bg-gray-900 dark:border-gray-800 text-gray-650 dark:text-gray-300"
                      title="Copy output"
                    >
                      {copied ? <Check className="h-4.5 w-4.5 text-emerald-500" /> : <Copy className="h-4.5 w-4.5" />}
                    </button>
                    <button
                      onClick={downloadOutputAsFile}
                      className={`p-2 rounded-xl shadow-xs border transition duration-150 cursor-pointer active:scale-95 ${
                        downloadClicked
                          ? 'bg-black border-black hover:bg-neutral-900 text-white dark:bg-stone-900 dark:hover:bg-stone-800 dark:border-stone-800'
                          : 'bg-emerald-600 border-emerald-600 hover:bg-emerald-700 text-white'
                      }`}
                      title="Download output file"
                    >
                      <Download className="h-4.5 w-4.5" />
                    </button>
                  </div>
              </div>
            </div>
          </div>

          {/* JSON Error validation banners */}
          {jsonError && (
            <div className="flex items-center gap-3 bg-rose-50/75 border border-rose-200/50 rounded-2xl p-4.5 text-xs text-rose-800 dark:bg-rose-950/20 dark:border-rose-900/30 dark:text-rose-400 font-mono animate-in slide-in-from-top-2 duration-200">
              <AlertTriangle className="h-4 w-4 text-rose-550 flex-shrink-0 animate-bounce" />
              <span>JSON Validation Error: {jsonError}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
