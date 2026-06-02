import React from 'react';
import { 
  ImageDown, Scaling, Crop, RefreshCw, Eraser, 
  Upload, Download, ArrowRight, CheckCircle2, Sliders 
} from 'lucide-react';
import { Tool } from '../../types';

interface ImageToolsProps {
  tool: Tool;
  addNotification: (text: string, type: 'success' | 'error' | 'info') => void;
  triggerConfetti: () => void;
}

export default function ImageTools({ tool, addNotification, triggerConfetti }: ImageToolsProps) {
  const [sourceImg, setSourceImg] = React.useState<string | null>(null);
  const [sourceFile, setSourceFile] = React.useState<File | null>(null);
  const [processing, setProcessing] = React.useState(false);
  const [progress, setProgress] = React.useState(0);
  const [outputBlobUrl, setOutputBlobUrl] = React.useState<string | null>(null);
  const [outputFileName, setOutputFileName] = React.useState('');
  const [origSizeText, setOrigSizeText] = React.useState('');
  const [newSizeText, setNewSizeText] = React.useState('');

  const [downloadClicked, setDownloadClicked] = React.useState(false);
  const [autoDownloadOnProcess, setAutoDownloadOnProcess] = React.useState(false);

  const triggerDirectDownload = () => {
    if (!outputBlobUrl) {
      if (!sourceFile) {
        addNotification('Please upload your image source first to download!', 'error');
        return;
      }
      setAutoDownloadOnProcess(true);
      handleAction();
      addNotification('Processing image... Download will start automatically when finished!', 'info');
      return;
    }

    try {
      const link = document.createElement('a');
      link.href = outputBlobUrl;
      link.download = outputFileName;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      setTimeout(() => {
        document.body.removeChild(link);
      }, 100);
      
      setDownloadClicked(true);
      addNotification('Processed image downloaded successfully!', 'success');
    } catch {
      addNotification('Error initiating download.', 'error');
    }
  };

  React.useEffect(() => {
    setDownloadClicked(false);
    setAutoDownloadOnProcess(false);
  }, [sourceFile]);

  // Hook to watch for compiled output and trigger auto download
  React.useEffect(() => {
    if (outputBlobUrl && autoDownloadOnProcess) {
      try {
        const link = document.createElement('a');
        link.href = outputBlobUrl;
        link.download = outputFileName;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        document.body.appendChild(link);
        link.click();
        setTimeout(() => {
          document.body.removeChild(link);
        }, 100);
        
        setDownloadClicked(true);
        setAutoDownloadOnProcess(false);
        addNotification('Processed and downloaded successfully!', 'success');
      } catch {
        addNotification('Processed but failed to start download.', 'error');
      }
    }
  }, [outputBlobUrl, autoDownloadOnProcess, outputFileName]);

  // 1. Image Compressor States
  const [quality, setQuality] = React.useState<number>(75);

  // 2. Image Resizer States
  const [width, setWidth] = React.useState<number>(800);
  const [height, setHeight] = React.useState<number>(600);
  const [preserveAspect, setPreserveAspect] = React.useState(true);
  const [aspectRatioValue, setAspectRatioValue] = React.useState<number>(4/3);

  // 3. Image Cropper States
  const [cropWidth, setCropWidth] = React.useState<number>(300);
  const [cropHeight, setCropHeight] = React.useState<number>(300);
  const [cropX, setCropX] = React.useState<number>(50);
  const [cropY, setCropY] = React.useState<number>(50);

  // New percentage-based multi-touch manual cropper state
  const [cropPercentX, setCropPercentX] = React.useState<number>(15);
  const [cropPercentY, setCropPercentY] = React.useState<number>(15);
  const [cropPercentW, setCropPercentW] = React.useState<number>(70);
  const [cropPercentH, setCropPercentH] = React.useState<number>(70);

  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const gestureState = React.useRef<{
    type: 'move' | 'nw' | 'ne' | 'se' | 'sw' | 'n' | 's' | 'e' | 'w' | null;
    startX: number;
    startY: number;
    startPercentX: number;
    startPercentY: number;
    startPercentW: number;
    startPercentH: number;
  }>({
    type: null,
    startX: 0,
    startY: 0,
    startPercentX: 15,
    startPercentY: 15,
    startPercentW: 70,
    startPercentH: 70,
  });

  const handleGestureMove = (e: MouseEvent | TouchEvent) => {
    const gesture = gestureState.current;
    if (!gesture.type || !containerRef.current) return;

    if (e.cancelable) {
      e.preventDefault();
    }

    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

    const rect = containerRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const deltaPercentX = ((clientX - gesture.startX) / rect.width) * 100;
    const deltaPercentY = ((clientY - gesture.startY) / rect.height) * 100;

    let newX = gesture.startPercentX;
    let newY = gesture.startPercentY;
    let newW = gesture.startPercentW;
    let newH = gesture.startPercentH;

    const minSize = 10;

    if (gesture.type === 'move') {
      newX = Math.max(0, Math.min(100 - gesture.startPercentW, gesture.startPercentX + deltaPercentX));
      newY = Math.max(0, Math.min(100 - gesture.startPercentH, gesture.startPercentY + deltaPercentY));
    } else {
      if (gesture.type.includes('w')) {
        const possibleX = gesture.startPercentX + deltaPercentX;
        const possibleW = gesture.startPercentW - deltaPercentX;
        if (possibleX >= 0 && possibleW >= minSize) {
          newX = possibleX;
          newW = possibleW;
        } else if (possibleX < 0) {
          newX = 0;
          newW = gesture.startPercentX + gesture.startPercentW;
        } else if (possibleW < minSize) {
          newX = gesture.startPercentX + gesture.startPercentW - minSize;
          newW = minSize;
        }
      }
      if (gesture.type.includes('e')) {
        newW = Math.max(minSize, Math.min(100 - newX, gesture.startPercentW + deltaPercentX));
      }
      if (gesture.type.includes('n')) {
        const possibleY = gesture.startPercentY + deltaPercentY;
        const possibleH = gesture.startPercentH - deltaPercentY;
        if (possibleY >= 0 && possibleH >= minSize) {
          newY = possibleY;
          newH = possibleH;
        } else if (possibleY < 0) {
          newY = 0;
          newH = gesture.startPercentY + gesture.startPercentH;
        } else if (possibleH < minSize) {
          newY = gesture.startPercentY + gesture.startPercentH - minSize;
          newH = minSize;
        }
      }
      if (gesture.type.includes('s')) {
        newH = Math.max(minSize, Math.min(100 - newY, gesture.startPercentH + deltaPercentY));
      }
    }

    setCropPercentX(parseFloat(newX.toFixed(2)));
    setCropPercentY(parseFloat(newY.toFixed(2)));
    setCropPercentW(parseFloat(newW.toFixed(2)));
    setCropPercentH(parseFloat(newH.toFixed(2)));
  };

  const handleGestureEnd = () => {
    gestureState.current.type = null;
    document.removeEventListener('mousemove', handleGestureMove);
    document.removeEventListener('mouseup', handleGestureEnd);
    document.removeEventListener('touchmove', handleGestureMove);
    document.removeEventListener('touchend', handleGestureEnd);
  };

  const startGesture = (
    e: React.MouseEvent | React.TouchEvent,
    type: 'move' | 'nw' | 'ne' | 'se' | 'sw' | 'n' | 's' | 'e' | 'w'
  ) => {
    e.stopPropagation();
    
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

    gestureState.current = {
      type,
      startX: clientX,
      startY: clientY,
      startPercentX: cropPercentX,
      startPercentY: cropPercentY,
      startPercentW: cropPercentW,
      startPercentH: cropPercentH,
    };

    document.addEventListener('mousemove', handleGestureMove);
    document.addEventListener('mouseup', handleGestureEnd);
    document.addEventListener('touchmove', handleGestureMove, { passive: false });
    document.addEventListener('touchend', handleGestureEnd);
  };

  React.useEffect(() => {
    return () => {
      document.removeEventListener('mousemove', handleGestureMove);
      document.removeEventListener('mouseup', handleGestureEnd);
      document.removeEventListener('touchmove', handleGestureMove);
      document.removeEventListener('touchend', handleGestureEnd);
    };
  }, []);

  // 4. Image Converter States
  const [targetFormat, setTargetFormat] = React.useState<'png' | 'jpeg' | 'webp'>('png');

  // 5. BG Remover States
  const [tolerance, setTolerance] = React.useState<number>(30);
  const [keyColor, setKeyColor] = React.useState('#ffffff'); // Default remove near-white

  const fileInputRef = React.useRef<HTMLInputElement | null>(null);

  React.useEffect(() => {
    // Clear state on tool change
    setSourceImg(null);
    setSourceFile(null);
    setProcessing(false);
    setProgress(0);
    setOutputBlobUrl(null);
    setDownloadClicked(false);
    setAutoDownloadOnProcess(false);
  }, [tool.id]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const loadFile = (file: File) => {
    setSourceFile(file);
    setOrigSizeText((file.size / 1024).toFixed(1) + ' KB');
    
    const reader = new FileReader();
    reader.onload = (e) => {
      const src = e.target?.result as string;
      setSourceImg(src);

      // Initialize dimensions from actual image loaded
      const img = new Image();
      img.onload = () => {
        setWidth(img.width);
        setHeight(img.height);
        setAspectRatioValue(img.width / img.height);
        
        // Setup crops
        setCropWidth(Math.floor(img.width * 0.6));
        setCropHeight(Math.floor(img.height * 0.6));
      };
      img.src = src;
    };
    reader.readAsDataURL(file);
    setOutputBlobUrl(null);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      loadFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      loadFile(e.target.files[0]);
    }
  };

  const calculateSizeFromBase64 = (base64String: string): string => {
    const stringLength = base64String.length - 'data:image/png;base64,'.length;
    const sizeInBytes = 4 * Math.ceil((stringLength / 3)) * 0.56248962; // Approximations
    return (sizeInBytes / 1024).toFixed(1) + ' KB';
  };

  // Processing Animator
  const runProcess = (stepMsgs: string[], onDone: () => void) => {
    setProcessing(true);
    setProgress(0);

    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setProcessing(false);
            onDone();
          }, 300);
          return 100;
        }
        return p + 20;
      });
    }, 100);
  };

  // Image Compressor Execution
  const runImageCompressor = () => {
    if (!sourceImg || !sourceFile) return;

    runProcess(['Loading JPEG...', 'Quantizing pixels...', 'Compressing clusters...', 'Exporting output...'], () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0);
          const dataUrl = canvas.toDataURL('image/jpeg', quality / 100);
          setOutputBlobUrl(dataUrl);
          setNewSizeText(calculateSizeFromBase64(dataUrl));
          setOutputFileName(`compressed_${sourceFile.name.split('.')[0]}.jpg`);
          
          triggerConfetti();
          addNotification('Image compressed successfully!', 'success');
        }
      };
      img.src = sourceImg;
    });
  };

  // Image Resizer Execution
  const runImageResizer = () => {
    if (!sourceImg || !sourceFile) return;

    runProcess(['Rescaling grid boundary...', 'Interpolating subpixels...', 'Rendering viewport...', 'Exporting resized canvas...'], () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const format = sourceFile.type === 'image/png' ? 'image/png' : 'image/jpeg';
          const extension = sourceFile.type === 'image/png' ? 'png' : 'jpg';
          const dataUrl = canvas.toDataURL(format, 0.85);

          setOutputBlobUrl(dataUrl);
          setNewSizeText(calculateSizeFromBase64(dataUrl));
          setOutputFileName(`resized_${width}x${height}_${sourceFile.name.split('.')[0]}.${extension}`);

          triggerConfetti();
          addNotification('Image dimension resized successfully!', 'success');
        }
      };
      img.src = sourceImg;
    });
  };

  // Image Cropper Execution
  const runImageCropper = () => {
    if (!sourceImg || !sourceFile) return;

    runProcess(['Isolating boundary grid...', 'Extracting coordinates...', 'Re-rendering cropped viewport...'], () => {
      const img = new Image();
      img.onload = () => {
        const actualX = Math.round((cropPercentX / 100) * img.width);
        const actualY = Math.round((cropPercentY / 100) * img.height);
        const actualW = Math.max(1, Math.round((cropPercentW / 100) * img.width));
        const actualH = Math.max(1, Math.round((cropPercentH / 100) * img.height));

        const canvas = document.createElement('canvas');
        canvas.width = actualW;
        canvas.height = actualH;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(
            img,
            actualX, actualY, actualW, actualH, // source coordinate bounds
            0, 0, actualW, actualH // destination coordinates
          );
          const dataUrl = canvas.toDataURL(sourceFile.type, 0.9);
          setOutputBlobUrl(dataUrl);
          setNewSizeText(calculateSizeFromBase64(dataUrl));
          setOutputFileName(`cropped_${actualW}x${actualH}_${String(sourceFile.name).replace(/\s+/g, '_')}`);

          triggerConfetti();
          addNotification('Image crop boundary generated completely!', 'success');
        }
      };
      img.src = sourceImg;
    });
  };

  // Image Converter Execution
  const runImageConverter = () => {
    if (!sourceImg || !sourceFile) return;

    runProcess(['Checking file MIME settings...', 'Converting visual raster streams...', 'Packaging image layout...'], () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          // If format is Jpeg, fill background color white first
          if (targetFormat === 'jpeg') {
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(0, 0, img.width, img.height);
          }
          ctx.drawImage(img, 0, 0);
          
          const mime = `image/${targetFormat}`;
          const dataUrl = canvas.toDataURL(mime, 0.9);
          setOutputBlobUrl(dataUrl);
          setNewSizeText(calculateSizeFromBase64(dataUrl));
          setOutputFileName(`converted_format_${sourceFile.name.split('.')[0]}.${targetFormat === 'jpeg' ? 'jpg' : targetFormat}`);

          triggerConfetti();
          addNotification(`Image converted to ${targetFormat.toUpperCase()}!`, 'success');
        }
      };
      img.src = sourceImg;
    });
  };

  // Background Chroma Eraser Execution
  const hexToRgb = (hex: string) => {
    const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
    const fullHex = hex.replace(shorthandRegex, (m, r, g, b) => r + r + g + g + b + b);
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(fullHex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : { r: 255, g: 255, b: 255 };
  };

  const runBgRemover = () => {
    if (!sourceImg || !sourceFile) return;

    runProcess(['Initializing alpha mask channel...', 'Calculating high-contrast edge bounds...', 'Keying solid chroma background...'], () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0);
          const imgData = ctx.getImageData(0, 0, img.width, img.height);
          const data = imgData.data;

          const keyRgb = hexToRgb(keyColor);

          // Iterate pixels in canvas and erase values near threshold tolerance
          for (let i = 0; i < data.length; i += 4) {
            const r = data[i];
            const g = data[i+1];
            const b = data[i+2];

            // Distance calculation
            const diffR = Math.abs(r - keyRgb.r);
            const diffG = Math.abs(g - keyRgb.g);
            const diffB = Math.abs(b - keyRgb.b);
            const distance = Math.max(diffR, diffG, diffB);

            if (distance <= tolerance) {
              data[i + 3] = 0; // Completely alpha transparent
            }
          }
          ctx.putImageData(imgData, 0, 0);

          const dataUrl = canvas.toDataURL('image/png'); // Force PNG for transparency
          setOutputBlobUrl(dataUrl);
          setNewSizeText(calculateSizeFromBase64(dataUrl));
          setOutputFileName(`transparent_${sourceFile.name.split('.')[0]}.png`);

          triggerConfetti();
          addNotification('Chroma background transparency keyed successfully!', 'success');
        }
      };
      img.src = sourceImg;
    });
  };

  const handleAction = () => {
    switch (tool.id) {
      case 'image-compressor': return runImageCompressor();
      case 'image-resizer': return runImageResizer();
      case 'image-cropper': return runImageCropper();
      case 'image-converter': return runImageConverter();
      case 'bg-remover': return runBgRemover();
      default: break;
    }
  };

  // Aspect Ratio calculations
  const updateWidth = (w: number) => {
    setWidth(w);
    if (preserveAspect) {
      setHeight(Math.round(w / aspectRatioValue));
    }
  };

  const updateHeight = (h: number) => {
    setHeight(h);
    if (preserveAspect) {
      setWidth(Math.round(h * aspectRatioValue));
    }
  };

  return (
    <div className="space-y-6" id={`image-workspace-${tool.id}`}>
      {/* Dynamic Header */}
      <div className="flex flex-col gap-1.5 border-b border-gray-100 pb-5 dark:border-gray-800">
        <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
          {tool.id === 'image-compressor' && <ImageDown className="h-5.5 w-5.5 text-blue-500" />}
          {tool.id === 'image-resizer' && <Scaling className="h-5.5 w-5.5 text-blue-500" />}
          {tool.id === 'image-cropper' && <Crop className="h-5.5 w-5.5 text-blue-500" />}
          {tool.id === 'image-converter' && <RefreshCw className="h-5.5 w-5.5 text-blue-500" />}
          {tool.id === 'bg-remover' && <Eraser className="h-5.5 w-5.5 text-blue-500" />}
          <span>{tool.name} Workspace</span>
        </h3>
        <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
          In-browser GPU-accelerated graphic manipulation. Absolute privacy, 100% serverless.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
        
        {/* Left Graphics Upload & Interactive View */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          {!sourceImg ? (
            <div
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className="cursor-pointer border-2 border-dashed border-gray-200 bg-gray-50/50 hover:bg-gray-50 dark:border-gray-800 dark:bg-gray-950/40 dark:hover:bg-gray-900/40 rounded-2xl flex flex-col items-center justify-center p-12 text-center transition-all duration-300 min-h-80"
              id="image-drag-drop"
            >
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                className="hidden"
              />
              <div className="p-4 rounded-full bg-blue-50/85 text-blue-600 dark:bg-blue-950/65 dark:text-blue-400 mb-4 select-none">
                <Upload className="h-7 w-7" />
              </div>
              <h4 className="font-semibold text-gray-800 dark:text-gray-200 text-sm sm:text-base leading-tight">
                Drag and drop your graphics file here
              </h4>
              <p className="text-xs text-gray-400 mt-1 max-w-xs">
                Supports PNG, JPEG, JPG, WebP, GIF. Runs fully within local memory.
              </p>
            </div>
          ) : (
            <div className="border border-gray-150/70 bg-white rounded-2xl p-5 dark:border-gray-805 dark:bg-gray-950 flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800/80 pb-3 mb-1 text-xs font-semibold text-gray-400">
                <span className="flex items-center gap-1.5">
                  <Sliders className="h-4 w-4" />
                  <span>Interactive Editor Canvas</span>
                </span>
                <button
                  onClick={() => {
                    setSourceImg(null); 
                    setSourceFile(null); 
                    setOutputBlobUrl(null);
                  }}
                  className="text-rose-500 hover:underline font-semibold cursor-pointer"
                >
                  Clear Graphic
                </button>
              </div>

              {/* Graphical View Area */}
              <div className="relative min-h-64 bg-gray-90 dark:bg-gray-900/40 rounded-xl overflow-hidden flex items-center justify-center p-3 border border-gray-100/45 dark:border-gray-800/20 shadow-inner">
                {/* Visual crop bounding handles overlay */}
                {tool.id === 'image-cropper' ? (
                  <div className="relative inline-block select-none" ref={containerRef}>
                    <img
                      src={sourceImg}
                      alt="Crop Viewpoint Source"
                      className="max-h-96 object-contain rounded-lg opacity-85 select-none pointer-events-none"
                    />
                    
                    {/* Bounding box outline overlay representation */}
                    <div 
                      className="absolute border-2 border-emerald-500 bg-black/35 rounded-xs flex items-center justify-center shadow-lg transition-all shadow-black/40 touch-none"
                      style={{
                        left: `${cropPercentX}%`,
                        top: `${cropPercentY}%`,
                        width: `${cropPercentW}%`,
                        height: `${cropPercentH}%`,
                        cursor: 'move'
                      }}
                      onMouseDown={(e) => startGesture(e, 'move')}
                      onTouchStart={(e) => startGesture(e, 'move')}
                    >
                      {/* Grid representation (Rule of Thirds) */}
                      <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 pointer-events-none opacity-40">
                        <div className="border-r border-b border-white/55"></div>
                        <div className="border-r border-b border-white/55"></div>
                        <div className="border-b border-white/55"></div>
                        <div className="border-r border-b border-white/55"></div>
                        <div className="border-r border-b border-white/55"></div>
                        <div className="border-b border-white/55"></div>
                        <div className="border-r border-white/55"></div>
                        <div className="border-r border-white/55"></div>
                        <div></div>
                      </div>

                      {/* Visual Corners (touch-friendly targets) */}
                      {/* Northwest */}
                      <div 
                        onMouseDown={(e) => startGesture(e, 'nw')}
                        onTouchStart={(e) => startGesture(e, 'nw')}
                        className="absolute -top-3.5 -left-3.5 w-7 h-7 flex items-center justify-center cursor-nwse-resize z-50 group/handle"
                      >
                        <span className="w-4 h-4 bg-emerald-500 rounded-full border-2 border-white shadow-md transition-transform group-hover/handle:scale-125"></span>
                      </div>
                      {/* Northeast */}
                      <div 
                        onMouseDown={(e) => startGesture(e, 'ne')}
                        onTouchStart={(e) => startGesture(e, 'ne')}
                        className="absolute -top-3.5 -right-3.5 w-7 h-7 flex items-center justify-center cursor-nesw-resize z-50 group/handle"
                      >
                        <span className="w-4 h-4 bg-emerald-500 rounded-full border-2 border-white shadow-md transition-transform group-hover/handle:scale-125"></span>
                      </div>
                      {/* Southwest */}
                      <div 
                        onMouseDown={(e) => startGesture(e, 'sw')}
                        onTouchStart={(e) => startGesture(e, 'sw')}
                        className="absolute -bottom-3.5 -left-3.5 w-7 h-7 flex items-center justify-center cursor-nesw-resize z-50 group/handle"
                      >
                        <span className="w-4 h-4 bg-emerald-500 rounded-full border-2 border-white shadow-md transition-transform group-hover/handle:scale-125"></span>
                      </div>
                      {/* Southeast */}
                      <div 
                        onMouseDown={(e) => startGesture(e, 'se')}
                        onTouchStart={(e) => startGesture(e, 'se')}
                        className="absolute -bottom-3.5 -right-3.5 w-7 h-7 flex items-center justify-center cursor-nwse-resize z-50 group/handle"
                      >
                        <span className="w-4 h-4 bg-emerald-500 rounded-full border-2 border-white shadow-md transition-transform group-hover/handle:scale-125"></span>
                      </div>

                      {/* Mid-edge handles (top, bottom, left, right) */}
                      {/* North */}
                      <div 
                        onMouseDown={(e) => startGesture(e, 'n')}
                        onTouchStart={(e) => startGesture(e, 'n')}
                        className="absolute -top-3 left-1/4 right-1/4 h-6 cursor-ns-resize z-40 flex items-center justify-center group/edge"
                      >
                        <span className="w-8 h-2 bg-emerald-500 rounded-full border border-white shadow-sm opacity-80 group-hover/edge:opacity-100 transition-opacity"></span>
                      </div>
                      {/* South */}
                      <div 
                        onMouseDown={(e) => startGesture(e, 's')}
                        onTouchStart={(e) => startGesture(e, 's')}
                        className="absolute -bottom-3 left-1/4 right-1/4 h-6 cursor-ns-resize z-40 flex items-center justify-center group/edge"
                      >
                        <span className="w-8 h-2 bg-emerald-500 rounded-full border border-white shadow-sm opacity-80 group-hover/edge:opacity-100 transition-opacity"></span>
                      </div>
                      {/* West */}
                      <div 
                        onMouseDown={(e) => startGesture(e, 'w')}
                        onTouchStart={(e) => startGesture(e, 'w')}
                        className="absolute -left-3 top-1/4 bottom-1/4 w-6 cursor-ew-resize z-40 flex items-center justify-center group/edge"
                      >
                        <span className="h-8 w-2 bg-emerald-500 rounded-full border border-white shadow-sm opacity-80 group-hover/edge:opacity-100 transition-opacity"></span>
                      </div>
                      {/* East */}
                      <div 
                        onMouseDown={(e) => startGesture(e, 'e')}
                        onTouchStart={(e) => startGesture(e, 'e')}
                        className="absolute -right-3 top-1/4 bottom-1/4 w-6 cursor-ew-resize z-40 flex items-center justify-center group/edge"
                      >
                        <span className="h-8 w-2 bg-emerald-500 rounded-full border border-white shadow-sm opacity-80 group-hover/edge:opacity-100 transition-opacity"></span>
                      </div>

                      <div className="absolute top-2 left-2 bg-emerald-600/90 text-[9px] font-mono font-black text-white px-1.5 py-0.5 rounded-sm select-none shadow-sm flex items-center gap-1">
                        <Crop className="h-2.5 w-2.5" />
                        <span>CROP FRAME</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <img
                    src={sourceImg}
                    alt="Loaded Workspace Pixel Content"
                    className="max-h-96 object-contain rounded-lg shadow-sm"
                  />
                )}
              </div>

              {/* Upload Meta details */}
              <div className="flex flex-wrap items-center gap-5 text-xs text-gray-400 font-medium">
                <div>Original Dimensions: <span className="font-bold text-gray-700 dark:text-gray-300" id="orig-dim-display">{preserveAspect && width ? `${width} x ${height} px` : '800 x 600 px'}</span></div>
                <div>Original File Weight: <span className="font-bold text-gray-700 dark:text-gray-300" id="orig-weight-display">{origSizeText}</span></div>
              </div>

            </div>
          )}
        </div>

        {/* Right Configuration Drawer Panels */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="border border-gray-150/70 bg-white rounded-2xl p-5 dark:border-gray-850 dark:bg-gray-950 flex flex-col gap-4">
            <h4 className="font-display font-bold text-gray-850 dark:text-white text-xs uppercase tracking-wider">
              Tool Configurations
            </h4>

            {/* 1. COMPRESSOR */}
            {tool.id === 'image-compressor' && (
              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-center text-xs font-semibold text-gray-500">
                  <span>Compression Quality</span>
                  <span className="text-blue-600 font-bold dark:text-blue-400">{quality}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="95"
                  value={quality}
                  onChange={(e) => setQuality(parseInt(e.target.value))}
                  className="w-full accent-blue-600"
                />
                <p className="text-[10px] text-gray-400 leading-tight">
                  Lowering compressing ratios allows massive file reductions with virtually invisible pixel changes.
                </p>
              </div>
            )}

            {/* 2. RESIZER */}
            {tool.id === 'image-resizer' && (
              <div className="flex flex-col gap-3.5">
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-semibold text-gray-450 uppercase tracking-wider">
                      Rescaled Width (px)
                    </label>
                    <input
                      type="number"
                      value={width}
                      onChange={(e) => updateWidth(Math.max(10, parseInt(e.target.value) || 0))}
                      className="rounded-xl border border-gray-200 px-3 py-2 text-sm dark:border-gray-800 text-gray-800 dark:text-gray-200 focus:outline-hidden"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-semibold text-gray-450 uppercase tracking-wider">
                      Rescaled Height (px)
                    </label>
                    <input
                      type="number"
                      value={height}
                      onChange={(e) => updateHeight(Math.max(10, parseInt(e.target.value) || 0))}
                      className="rounded-xl border border-gray-200 px-3 py-2 text-sm dark:border-gray-800 text-gray-800 dark:text-gray-200 focus:outline-hidden"
                    />
                  </div>
                </div>

                <label className="flex items-center gap-2 text-xs font-semibold text-gray-500 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={preserveAspect}
                    onChange={(e) => setPreserveAspect(e.target.checked)}
                    className="rounded-sm accent-blue-600"
                  />
                  <span>Constrain Proportions Ratio</span>
                </label>
              </div>
            )}

            {/* 3. CROPPER CHANNEL */}
            {tool.id === 'image-cropper' && (
              <div className="flex flex-col gap-3.5">
                <div className="p-3 bg-emerald-50/50 dark:bg-emerald-950/10 border border-emerald-100 dark:border-emerald-900/20 rounded-xl">
                  <p className="text-xs font-bold text-emerald-800 dark:text-emerald-350 flex items-center gap-1.5 mb-1 bg-transparent">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <span>Free Scale Drag Cropper</span>
                  </p>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-relaxed font-semibold">
                    Touch-scale enabled! Drag corners, round edges, or drag the frame box to adjust your crop area freely using fingers on mobile or mouse on desktop.
                  </p>
                </div>

                <div className="flex flex-col gap-2">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    Quick Frame Presets
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => {
                        setCropPercentX(15);
                        setCropPercentY(15);
                        setCropPercentW(70);
                        setCropPercentH(70);
                        addNotification('Reset crop area to standard free-scale bounds!', 'info');
                      }}
                      className="py-2 px-2.5 bg-gray-50 hover:bg-gray-100 border border-gray-150 rounded-xl text-[11px] font-bold text-gray-700 dark:bg-stone-900 dark:border-stone-800 dark:text-stone-300 dark:hover:bg-stone-800 transition active:scale-95 cursor-pointer text-center"
                    >
                      Reset Full Box
                    </button>
                    <button
                      onClick={() => {
                        setCropPercentX(25);
                        setCropPercentY(25);
                        setCropPercentW(50);
                        setCropPercentH(50);
                        addNotification('Set crop area to centered square ratio!', 'info');
                      }}
                      className="py-2 px-2.5 bg-gray-50 hover:bg-gray-100 border border-gray-150 rounded-xl text-[11px] font-bold text-gray-700 dark:bg-stone-900 dark:border-stone-800 dark:text-stone-300 dark:hover:bg-stone-800 transition active:scale-95 cursor-pointer text-center"
                    >
                      Center Square
                    </button>
                    <button
                      onClick={() => {
                        setCropPercentX(10);
                        setCropPercentY(30);
                        setCropPercentW(80);
                        setCropPercentH(40);
                        addNotification('Set crop area to horizontal wide banner ratio!', 'info');
                      }}
                      className="py-2 px-2.5 bg-gray-50 hover:bg-gray-100 border border-gray-150 rounded-xl text-[11px] font-bold text-gray-700 dark:bg-stone-900 dark:border-stone-800 dark:text-stone-300 dark:hover:bg-stone-800 transition active:scale-95 cursor-pointer text-center"
                    >
                      Wide Banner
                    </button>
                    <button
                      onClick={() => {
                        setCropPercentX(30);
                        setCropPercentY(10);
                        setCropPercentW(40);
                        setCropPercentH(80);
                        addNotification('Set crop area to vertical portrait bounds!', 'info');
                      }}
                      className="py-2 px-2.5 bg-gray-50 hover:bg-gray-100 border border-gray-150 rounded-xl text-[11px] font-bold text-gray-700 dark:bg-stone-900 dark:border-stone-800 dark:text-stone-300 dark:hover:bg-stone-800 transition active:scale-95 cursor-pointer text-center"
                    >
                      Portrait Frame
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* 4. CONVERTER */}
            {tool.id === 'image-converter' && (
              <div className="flex flex-col gap-2.5">
                <label className="text-xs font-semibold text-gray-500">Target Output Format</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['png', 'jpeg', 'webp'] as const).map((fmt) => (
                    <button
                      key={fmt}
                      onClick={() => setTargetFormat(fmt)}
                      className={`py-2 rounded-xl text-xs font-bold uppercase transition ${
                        targetFormat === fmt
                          ? 'bg-blue-600 text-white shadow-sm'
                          : 'bg-gray-50 text-gray-650 hover:bg-gray-100 border border-gray-150 dark:bg-gray-900 dark:text-gray-350 dark:border-gray-800'
                      }`}
                    >
                      {fmt === 'jpeg' ? 'JPG/JPEG' : fmt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* 5. BG REMOVER */}
            {tool.id === 'bg-remover' && (
              <div className="flex flex-col gap-3.5 bg-gray-50 dark:bg-gray-900/60 rounded-xl p-3 border border-gray-100/50 dark:border-gray-800/40">
                <div className="flex items-center justify-between gap-1.5">
                  <span className="text-[11px] font-bold text-gray-550 uppercase tracking-wider">Key Background Color</span>
                  <input
                    type="color"
                    value={keyColor}
                    onChange={(e) => setKeyColor(e.target.value)}
                    className="h-7 w-12 rounded cursor-pointer border-none bg-transparent"
                    id="chroma-bg-picker"
                  />
                </div>
                <div className="flex flex-col gap-1 mt-1">
                  <div className="flex justify-between text-[11px] font-semibold text-gray-500">
                    <span>Erase Tolerance: ({tolerance})</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={tolerance}
                    onChange={(e) => setTolerance(parseInt(e.target.value))}
                    className="w-full accent-blue-600"
                  />
                </div>
              </div>
            )}

            {/* Action triggering */}
            {processing ? (
              <div className="flex flex-col items-center justify-center py-4 bg-gray-50 dark:bg-indigo-950/10 border border-dashed border-blue-250 rounded-xl">
                <div className="animate-spin rounded-full h-9 w-9 border-4 border-blue-100 border-t-blue-600"></div>
                <div className="text-[11px] font-semibold text-gray-700 dark:text-gray-300 mt-2.5">
                  Processing graphic stream... ({progress}%)
                </div>
              </div>
            ) : (
              <button
                onClick={handleAction}
                disabled={!sourceImg}
                className={`w-full rounded-xl py-3.5 font-bold text-sm tracking-wide shadow-sm flex items-center justify-center gap-2 transition-all active:scale-98 ${
                  !sourceImg
                    ? 'bg-gray-100 text-gray-405 cursor-not-allowed dark:bg-gray-900/80 dark:text-gray-600'
                    : 'bg-blue-600 text-white hover:bg-blue-550 shadow-md shadow-blue-500/10 cursor-pointer'
                }`}
              >
                <span>Process Graphic</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}

            {/* Download elements (Always rendered) */}
            <div className={`border rounded-2xl p-4 flex flex-col gap-3.5 transition duration-200 ${
              outputBlobUrl 
                ? 'border-emerald-250 bg-emerald-50/10 dark:border-emerald-900/30' 
                : 'border-gray-200 bg-gray-50/30 dark:border-gray-800'
            }`}>
              <div className="flex flex-col">
                <span className={`text-[10px] font-bold uppercase tracking-widest leading-none mb-1 ${
                  outputBlobUrl ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-400 dark:text-gray-500'
                }`}>
                  {outputBlobUrl ? 'Export Output Generated' : 'Export Output Channels'}
                </span>
                <span className="text-xs font-bold text-gray-800 dark:text-gray-200 truncate leading-tight">
                  {outputBlobUrl ? outputFileName : '[Output generated automatically on click]'}
                </span>
                <div className="flex items-center gap-2.5 mt-1 text-[10px] font-semibold text-slate-400 font-mono">
                  <span>Before: {outputBlobUrl ? origSizeText : '0 KB'}</span>
                  <span>→</span>
                  <span className={outputBlobUrl ? 'text-emerald-500 font-extrabold' : ''}>New: {outputBlobUrl ? newSizeText : '0 KB'}</span>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <button
                  onClick={triggerDirectDownload}
                  className={`w-full rounded-xl font-bold text-xs py-3 text-center transition-all border duration-150 shadow-sm flex items-center justify-center gap-1.5 cursor-pointer ${
                    downloadClicked
                      ? 'bg-black border-black hover:bg-neutral-900 text-white dark:bg-stone-900 dark:hover:bg-stone-800 dark:border-stone-800'
                      : 'bg-emerald-600 border-emerald-600 hover:bg-emerald-700 text-white shadow-sm'
                  }`}
                  id="image-download-btn"
                >
                  <Download className="h-4 w-4" />
                  <span>Download File</span>
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
