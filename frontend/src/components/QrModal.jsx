import React, { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { X, Download, Copy, Check, ExternalLink, QrCode as QrIcon, Sparkles } from 'lucide-react';
import { useToast } from './Toast';

export const QrModal = ({ isOpen, onClose, shortUrl, title }) => {
  const canvasRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const toast = useToast();

  useEffect(() => {
    if (isOpen && canvasRef.current && shortUrl) {
      QRCode.toCanvas(
        canvasRef.current,
        shortUrl,
        {
          width: 260,
          margin: 2,
          color: {
            dark: '#080c14',
            light: '#ffffff',
          },
          errorCorrectionLevel: 'H',
        },
        (error) => {
          if (error) console.error('Error generating QR Code:', error);
        }
      );
    }
  }, [isOpen, shortUrl]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shortUrl);
      setCopied(true);
      toast.success('Short link copied to clipboard!');
      setTimeout(() => setCopied(false), 2200);
    } catch (err) {
      toast.error('Failed to copy to clipboard');
    }
  };

  const handleDownload = () => {
    if (!canvasRef.current) return;
    const url = canvasRef.current.toDataURL('image/png');
    const link = document.createElement('a');
    
    // Extract shortcode or timestamp for clean filename
    const parts = shortUrl.split('/');
    const code = parts[parts.length - 1] || 'link';
    link.download = `linkforge-qr-${code}.png`;
    link.href = url;
    link.click();
    toast.success('QR Code downloaded as PNG!');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
    >
      {/* Click backdrop to close */}
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative w-full max-w-md bg-[#0c121e] border border-dark-border/90 rounded-3xl p-6 sm:p-7 shadow-2xl z-10 animate-slide-up">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-dark-border/80">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
              <QrIcon className="w-5 h-5" />
            </div>
            <div>
              <h3 id="qr-modal-title" className="text-base sm:text-lg font-bold text-white tracking-tight">
                Quick Response Code
              </h3>
              <p className="text-xs text-slate-400">Scannable with any mobile phone camera</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
            aria-label="Close QR Modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* QR Canvas Presentation Box */}
        <div className="my-6 flex flex-col items-center justify-center">
          <div className="p-4 bg-white rounded-2xl shadow-xl border-2 border-indigo-500/20 flex items-center justify-center">
            <canvas ref={canvasRef} className="rounded-xl max-w-full block" />
          </div>

          {title && (
            <p className="mt-4 text-sm font-semibold text-slate-200 text-center truncate max-w-xs px-2">
              {title}
            </p>
          )}

          <p className="mt-1 text-xs text-indigo-400 font-mono break-all text-center max-w-sm px-2">
            {shortUrl}
          </p>
        </div>

        {/* Action Toolbar */}
        <div className="grid grid-cols-2 gap-3 pt-2">
          <button
            onClick={handleCopy}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs sm:text-sm font-semibold transition-all active:scale-95 border border-slate-700"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied!' : 'Copy Link'}</span>
          </button>

          <button
            onClick={handleDownload}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-semibold transition-all active:scale-95 shadow-md shadow-indigo-600/30"
          >
            <Download className="w-4 h-4" />
            <span>Download PNG</span>
          </button>
        </div>

      </div>
    </div>
  );
};

