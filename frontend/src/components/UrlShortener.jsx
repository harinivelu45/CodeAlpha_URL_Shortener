import React, { useState, useRef } from 'react';
import { 
  Link2, 
  ArrowRight, 
  Copy, 
  Check, 
  ExternalLink, 
  QrCode, 
  Sparkles, 
  RefreshCw, 
  SlidersHorizontal, 
  X, 
  AlertCircle,
  ClipboardCheck,
  Globe,
  Tag,
  Hash,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { shortenUrl } from '../api/urlApi';
import { useToast } from './Toast';
import { QrModal } from './QrModal';
import { getShortUrl, getDomainName } from '../utils/urlHelper';

export const UrlShortener = ({ onUrlCreated }) => {
  const [originalUrl, setOriginalUrl] = useState('');
  const [customCode, setCustomCode] = useState('');
  const [title, setTitle] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);
  const [clientError, setClientError] = useState('');
  const [qrModalOpen, setQrModalOpen] = useState(false);

  const inputRef = useRef(null);
  const toast = useToast();

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text && text.trim()) {
        setOriginalUrl(text.trim());
        setClientError('');
        toast.info('Pasted URL from clipboard');
      }
    } catch (err) {
      toast.warning('Clipboard read blocked. Please paste URL manually.');
    }
  };

  const handleClear = () => {
    setOriginalUrl('');
    setCustomCode('');
    setTitle('');
    setClientError('');
    if (inputRef.current) inputRef.current.focus();
  };

  const validateInput = () => {
    const raw = originalUrl.trim();
    if (!raw) {
      setClientError('Please enter a destination URL to shorten.');
      return false;
    }

    let urlToTest = raw;
    if (!/^https?:\/\//i.test(urlToTest)) {
      urlToTest = `https://${urlToTest}`;
    }

    try {
      const parsed = new URL(urlToTest);
      if (!parsed.hostname || (!parsed.hostname.includes('.') && parsed.hostname !== 'localhost')) {
        setClientError('Please enter a valid domain name (e.g., github.com or my-site.org).');
        return false;
      }
    } catch (e) {
      setClientError('Invalid URL structure. Please verify and try again.');
      return false;
    }

    if (customCode.trim() && !/^[a-zA-Z0-9_-]{3,30}$/.test(customCode.trim())) {
      setClientError('Custom alias must be 3-30 characters (letters, numbers, dashes, underscores).');
      return false;
    }

    setClientError('');
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateInput()) return;

    setLoading(true);
    setClientError('');

    try {
      const response = await shortenUrl({
        originalUrl: originalUrl.trim(),
        customCode: customCode.trim() || undefined,
        title: title.trim() || undefined,
      });

      if (response.success) {
        setResult(response.data);
        toast.success('Short link forged successfully!');

        // Trigger celebratory confetti burst
        try {
          confetti({
            particleCount: 65,
            spread: 70,
            origin: { y: 0.65 },
            colors: ['#6366f1', '#06b6d4', '#10b981', '#ffffff']
          });
        } catch {
          // Ignore if confetti script fails
        }

        if (onUrlCreated) {
          onUrlCreated(response.data);
        }
      }
    } catch (err) {
      setClientError(err.message || 'Failed to shorten URL. Please try again.');
      toast.error(err.message || 'Failed to create short link');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async (urlToCopy) => {
    try {
      await navigator.clipboard.writeText(urlToCopy);
      setCopied(true);
      toast.success('Short link copied to clipboard!');
      setTimeout(() => setCopied(false), 2200);
    } catch (err) {
      toast.error('Failed to copy to clipboard');
    }
  };

  const handleReset = () => {
    setResult(null);
    setOriginalUrl('');
    setCustomCode('');
    setTitle('');
    setClientError('');
    setTimeout(() => {
      if (inputRef.current) inputRef.current.focus();
    }, 120);
  };

  // Build fully qualified reachable short URL
  const fullShortUrl = result ? getShortUrl(result) : '';
  const domain = result ? getDomainName(result.originalUrl) : '';

  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* SaaS Card Container with Radiant Border */}
      <div className="relative rounded-3xl p-[1px] bg-gradient-to-b from-indigo-500/30 via-slate-700/30 to-slate-800/50 shadow-2xl backdrop-blur-xl">
        <div className="bg-[#0b101c]/95 rounded-[23px] p-6 sm:p-8 border border-dark-border/80">
          
          {!result ? (
            /* Shortener Input Form */
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                    Destination URL
                  </label>
                  <span className="text-[11px] text-slate-500 font-mono">
                    HTTP or HTTPS supported
                  </span>
                </div>
                
                {/* Main Search/Shorten Bar */}
                <div className="relative flex items-center rounded-2xl bg-[#070b14] border border-dark-border/90 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-500/25 transition-all p-1.5 sm:p-2 shadow-inner">
                  <div className="pl-3 pr-2 text-indigo-400 flex-shrink-0">
                    <Link2 className="w-5 h-5" />
                  </div>

                  <input
                    ref={inputRef}
                    type="text"
                    value={originalUrl}
                    onChange={(e) => {
                      setOriginalUrl(e.target.value);
                      if (clientError) setClientError('');
                    }}
                    placeholder="Paste lengthy URL (e.g. https://github.com/organization/repository...)"
                    className="w-full bg-transparent px-2 py-2.5 text-sm sm:text-base text-white placeholder-slate-500 focus:outline-none"
                    autoComplete="off"
                    autoFocus
                  />

                  {originalUrl ? (
                    <button
                      type="button"
                      onClick={handleClear}
                      className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors mr-1 flex-shrink-0"
                      title="Clear input"
                      aria-label="Clear destination input"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handlePaste}
                      className="hidden sm:flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-700 rounded-lg transition-colors mr-1.5 border border-slate-700/60 flex-shrink-0"
                      title="Paste URL from clipboard"
                      aria-label="Paste URL from clipboard"
                    >
                      <ClipboardCheck className="w-3.5 h-3.5 text-indigo-300" />
                      <span>Paste</span>
                    </button>
                  )}

                  <button
                    type="submit"
                    disabled={loading || !originalUrl.trim()}
                    className="flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-600 hover:to-cyan-600 text-white font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed text-sm sm:text-base flex-shrink-0"
                  >
                    {loading ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin text-white" />
                        <span className="hidden sm:inline">Forging...</span>
                      </>
                    ) : (
                      <>
                        <span>Shorten</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Inline Error Alert */}
              {clientError && (
                <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-rose-950/40 border border-rose-500/30 text-rose-300 text-xs sm:text-sm animate-slide-up">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-400" />
                    <span>{clientError}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setClientError('')}
                    className="text-rose-400 hover:text-rose-200 p-1"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {/* Advanced Customization Drawer */}
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className="flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-indigo-300 transition-colors py-1 focus:outline-none"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 text-indigo-400" />
                  <span>{showAdvanced ? 'Hide Customization Options' : 'Customize Alias Slug & Title (Optional)'}</span>
                </button>

                {showAdvanced && (
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-3.5 border-t border-dark-border/80 animate-fade-in">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
                        <Hash className="w-3.5 h-3.5 text-indigo-400" />
                        <span>Custom Slug (Alias)</span>
                      </label>
                      <div className="flex items-center rounded-xl bg-[#070b14] border border-dark-border px-3 py-2 focus-within:border-indigo-500 focus-within:ring-1 focus-within:ring-indigo-500/30">
                        <span className="text-xs text-indigo-400 font-mono select-none mr-1 font-bold">/</span>
                        <input
                          type="text"
                          value={customCode}
                          onChange={(e) => setCustomCode(e.target.value.replace(/\s+/g, '-'))}
                          placeholder="e.g. docs-2025"
                          className="w-full bg-transparent text-sm text-white placeholder-slate-600 focus:outline-none font-mono"
                        />
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1">3-30 letters, numbers, or dashes</p>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
                        <Tag className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Link Title / Tag</span>
                      </label>
                      <div className="flex items-center rounded-xl bg-[#070b14] border border-dark-border px-3 py-2 focus-within:border-indigo-500 focus-within:ring-1 focus-within:ring-indigo-500/30">
                        <input
                          type="text"
                          value={title}
                          onChange={(e) => setTitle(e.target.value)}
                          placeholder="e.g. Product Documentation"
                          className="w-full bg-transparent text-sm text-white placeholder-slate-600 focus:outline-none"
                        />
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1">Helpful label in history & dashboard</p>
                    </div>
                  </div>
                )}
              </div>
            </form>
          ) : (
            /* Shortened Result Prominent Success View */
            <div className="space-y-5 animate-slide-up">
              
              {/* Success Header */}
              <div className="flex items-center justify-between pb-3 border-b border-dark-border">
                <div className="flex items-center gap-2 text-emerald-400 text-sm font-semibold">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  </div>
                  <span>Short link forged & ready to share!</span>
                </div>
                <button
                  onClick={handleReset}
                  className="flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white bg-slate-800/60 hover:bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700/60 transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Shorten Another</span>
                </button>
              </div>

              {/* Main Short Link Feature Bar */}
              <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-indigo-950/50 via-[#0e1628] to-cyan-950/40 border border-indigo-500/40 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1 overflow-hidden w-full sm:w-auto">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase font-mono font-bold text-indigo-300 tracking-wider">
                      Active Short Link
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-950/60 border border-emerald-500/30 text-emerald-300">
                      <ShieldCheck className="w-3 h-3" /> SSL Active
                    </span>
                  </div>
                  <div className="text-lg sm:text-2xl font-mono font-bold text-white tracking-tight break-all">
                    {fullShortUrl}
                  </div>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    onClick={() => handleCopy(fullShortUrl)}
                    className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all active:scale-95 shadow-md ${
                      copied
                        ? 'bg-emerald-600 text-white shadow-emerald-600/30'
                        : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30'
                    }`}
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-200" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? 'Copied!' : 'Copy Link'}</span>
                  </button>

                  <a
                    href={fullShortUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 hover:text-white transition-colors border border-slate-700"
                    title="Open short link (tests redirect & increments clicks)"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>

                  <button
                    onClick={() => setQrModalOpen(true)}
                    className="p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 hover:text-white transition-colors border border-slate-700"
                    title="View & Download QR Code"
                  >
                    <QrCode className="w-4 h-4 text-cyan-400" />
                  </button>
                </div>
              </div>

              {/* Destination Metadata Card */}
              <div className="p-4 rounded-xl bg-[#080d17] border border-dark-border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-400">
                <div className="flex items-center gap-2 overflow-hidden">
                  <Globe className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <span className="text-slate-500 font-mono">Target:</span>
                  <a
                    href={result.originalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-300 hover:text-indigo-300 hover:underline truncate"
                    title={result.originalUrl}
                  >
                    {result.originalUrl}
                  </a>
                </div>

                <div className="flex items-center gap-3 font-mono flex-shrink-0">
                  <span className="bg-slate-800 px-2 py-0.5 rounded border border-slate-700 text-slate-300">
                    Code: <strong className="text-white font-bold">{result.shortCode}</strong>
                  </span>
                  <span className="bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30 text-emerald-300">
                    Clicks: <strong className="text-emerald-200">{result.clicks || 0}</strong>
                  </span>
                </div>
              </div>

            </div>
          )}

        </div>
      </div>

      {/* QR Code Modal */}
      {result && (
        <QrModal
          isOpen={qrModalOpen}
          onClose={() => setQrModalOpen(false)}
          shortUrl={fullShortUrl}
          title={result.title || result.originalUrl}
        />
      )}
    </div>
  );
};

