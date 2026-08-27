import React, { useState, useEffect } from 'react';
import { 
  History, 
  ExternalLink, 
  Copy, 
  Check, 
  Trash2, 
  QrCode, 
  Search, 
  ArrowUpDown, 
  RefreshCw, 
  Calendar, 
  MousePointerClick, 
  AlertCircle,
  Link2,
  LayoutGrid,
  List,
  X,
  Globe,
  PlusCircle,
  ShieldAlert
} from 'lucide-react';
import { getAllUrls, deleteUrl } from '../api/urlApi';
import { useToast } from './Toast';
import { QrModal } from './QrModal';
import { getShortUrl, getDomainName } from '../utils/urlHelper';
import { Link } from 'react-router-dom';

export const UrlHistory = ({ refreshSignal, onUrlDeleted }) => {
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('newest'); // 'newest' | 'clicks' | 'oldest' | 'title'
  const [viewMode, setViewMode] = useState('cards'); // 'cards' | 'table'
  const [copiedId, setCopiedId] = useState(null);
  const [deletingItem, setDeletingItem] = useState(null); // { id, shortCode } for modal
  const [isDeleting, setIsDeleting] = useState(false);
  const [selectedQr, setSelectedQr] = useState(null); // { url, title }

  const toast = useToast();

  const fetchUrls = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getAllUrls();
      if (response.success) {
        setUrls(response.data || []);
      }
    } catch (err) {
      setError(err.message || 'Failed to load URL history.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUrls();
  }, [refreshSignal]);

  const handleCopy = async (id, shortUrl) => {
    try {
      await navigator.clipboard.writeText(shortUrl);
      setCopiedId(id);
      toast.success('Short link copied to clipboard!');
      setTimeout(() => setCopiedId(null), 2200);
    } catch (err) {
      toast.error('Failed to copy to clipboard');
    }
  };

  const confirmDelete = async () => {
    if (!deletingItem) return;
    const { id, shortCode } = deletingItem;

    setIsDeleting(true);
    try {
      const response = await deleteUrl(id);
      if (response.success) {
        setUrls((prev) => prev.filter((u) => u._id !== id && u.shortCode !== id && u.shortCode !== shortCode));
        toast.success(`Short link /${shortCode} deleted successfully.`);
        if (onUrlDeleted) onUrlDeleted();
      }
    } catch (err) {
      toast.error(err.message || 'Failed to delete URL');
    } finally {
      setIsDeleting(false);
      setDeletingItem(null);
    }
  };

  // Filter & sort logic
  const filteredUrls = urls
    .filter((item) => {
      const query = searchTerm.toLowerCase().trim();
      if (!query) return true;
      const orig = (item.originalUrl || '').toLowerCase();
      const code = (item.shortCode || '').toLowerCase();
      const title = (item.title || '').toLowerCase();
      return orig.includes(query) || code.includes(query) || title.includes(query);
    })
    .sort((a, b) => {
      if (sortBy === 'clicks') return (b.clicks || 0) - (a.clicks || 0);
      if (sortBy === 'oldest') return new Date(a.createdAt) - new Date(b.createdAt);
      if (sortBy === 'title') return (a.title || a.shortCode || '').localeCompare(b.title || b.shortCode || '');
      return new Date(b.createdAt) - new Date(a.createdAt); // newest first
    });

  const formatDate = (dateString) => {
    if (!dateString) return 'Just now';
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  return (
    <div className="w-full space-y-6">
      
      {/* Top Header & Filter Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
              <History className="w-5 h-5" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Link History Directory
            </h2>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold bg-slate-800 text-slate-300 border border-slate-700">
              {urls.length}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Search, inspect, and manage all your active shortened URLs.
          </p>
        </div>

        {/* Action Controls Bar */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Search Box */}
          <div className="relative flex items-center min-w-[200px] sm:min-w-[240px] flex-1 sm:flex-initial bg-[#070b14] border border-dark-border rounded-xl px-3 py-1.5 focus-within:border-indigo-500 transition-colors">
            <Search className="w-4 h-4 text-slate-500 mr-2 flex-shrink-0" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search links, slugs, tags..."
              className="bg-transparent text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none w-full"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="text-slate-500 hover:text-slate-300 ml-1 p-0.5"
                title="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-1.5 bg-[#070b14] border border-dark-border rounded-xl px-3 py-2 text-xs text-slate-300">
            <ArrowUpDown className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent text-white focus:outline-none cursor-pointer text-xs"
              aria-label="Sort links by"
            >
              <option value="newest" className="bg-[#0b101c] text-white">Newest</option>
              <option value="clicks" className="bg-[#0b101c] text-white">Most Clicks</option>
              <option value="oldest" className="bg-[#0b101c] text-white">Oldest</option>
              <option value="title" className="bg-[#0b101c] text-white">Title (A-Z)</option>
            </select>
          </div>

          {/* View Mode Toggle (Cards vs Table) */}
          <div className="hidden sm:flex items-center bg-[#070b14] border border-dark-border rounded-xl p-0.5">
            <button
              onClick={() => setViewMode('cards')}
              className={`p-1.5 rounded-lg transition-colors ${
                viewMode === 'cards'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Card Grid View"
              aria-label="Card Grid View"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-lg transition-colors ${
                viewMode === 'table'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Compact Table View"
              aria-label="Compact Table View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>

          {/* Refresh Button */}
          <button
            onClick={fetchUrls}
            disabled={loading}
            className="p-2 rounded-xl bg-[#070b14] border border-dark-border text-slate-400 hover:text-white hover:bg-slate-800 transition-colors focus:outline-none"
            title="Refresh link history"
            aria-label="Refresh link history"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-indigo-400' : ''}`} />
          </button>
        </div>
      </div>

      {/* Main Content Render */}
      {loading ? (
        /* Shimmer Loading Skeletons */
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="p-5 rounded-2xl bg-[#0c1322]/70 border border-dark-border animate-pulse flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-2.5 flex-1">
                <div className="h-5 bg-slate-800 rounded-md w-1/4"></div>
                <div className="h-4 bg-slate-800/60 rounded-md w-3/5"></div>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-8 w-20 bg-slate-800 rounded-lg"></div>
                <div className="h-8 w-8 bg-slate-800 rounded-lg"></div>
                <div className="h-8 w-8 bg-slate-800 rounded-lg"></div>
              </div>
            </div>
          ))}
        </div>
      ) : error ? (
        /* Error State Card */
        <div className="p-8 rounded-3xl bg-rose-950/30 border border-rose-500/20 text-center space-y-3 backdrop-blur-sm">
          <AlertCircle className="w-9 h-9 text-rose-400 mx-auto" />
          <h3 className="text-base font-bold text-white">Unable to fetch URL archive</h3>
          <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto">{error}</p>
          <button
            onClick={fetchUrls}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold shadow-md transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Try Again</span>
          </button>
        </div>
      ) : filteredUrls.length === 0 ? (
        /* Empty State Card */
        <div className="p-12 rounded-3xl bg-[#0b101d]/60 border border-dark-border text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mx-auto text-indigo-400 shadow-inner">
            <Link2 className="w-7 h-7" />
          </div>
          <div className="space-y-1.5">
            <h3 className="text-base sm:text-lg font-bold text-white">
              {searchTerm ? 'No matching short links found' : 'No shortened links generated yet'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto">
              {searchTerm
                ? `No link records matched "${searchTerm}". Try another keyword or clear the search.`
                : 'Your shortened links will appear here once created. Start by forging your first link above.'}
            </p>
          </div>
          {searchTerm ? (
            <button
              onClick={() => setSearchTerm('')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-400 hover:text-indigo-300 underline"
            >
              <span>Clear search filter</span>
            </button>
          ) : (
            <Link
              to="/workspace"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md transition-all active:scale-95"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Create Your First Link</span>
            </Link>
          )}
        </div>
      ) : viewMode === 'table' ? (
        /* Detailed Table View */
        <div className="overflow-x-auto rounded-2xl border border-dark-border bg-[#0b101d]/80 shadow-lg">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#080d17] border-b border-dark-border text-slate-400 font-mono uppercase tracking-wider">
              <tr>
                <th className="py-3 px-4">Short Link</th>
                <th className="py-3 px-4">Destination</th>
                <th className="py-3 px-4">Clicks</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-dark-border/60 text-slate-300">
              {filteredUrls.map((item) => {
                const shortUrl = getShortUrl(item);
                const isCopied = copiedId === item._id;
                const domain = getDomainName(item.originalUrl);

                return (
                  <tr key={item._id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-indigo-400">
                      <div className="flex items-center gap-2">
                        <span>/{item.shortCode}</span>
                        {item.title && (
                          <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300 text-[10px] font-sans font-medium truncate max-w-[140px]">
                            {item.title}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 max-w-xs">
                      <div className="flex items-center gap-1.5 truncate">
                        <Globe className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
                        <a
                          href={item.originalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-indigo-300 hover:underline truncate"
                          title={item.originalUrl}
                        >
                          {item.originalUrl}
                        </a>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-950/50 border border-emerald-500/30 text-emerald-300 text-[11px]">
                        <MousePointerClick className="w-3 h-3" />
                        <strong>{item.clicks || 0}</strong>
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-slate-400 text-[11px] whitespace-nowrap">
                      {formatDate(item.createdAt)}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleCopy(item._id, shortUrl)}
                          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                          title="Copy short link"
                          aria-label="Copy short link"
                        >
                          {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                        <a
                          href={shortUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-lg bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 hover:text-white transition-colors border border-indigo-500/30"
                          title="Visit link"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                        <button
                          onClick={() => setSelectedQr({ url: shortUrl, title: item.title || item.originalUrl })}
                          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                          title="QR Code"
                          aria-label="View QR Code"
                        >
                          <QrCode className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setDeletingItem({ id: item._id, shortCode: item.shortCode })}
                          className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 hover:text-rose-300 transition-colors border border-rose-500/20"
                          title="Delete short link"
                          aria-label="Delete short link"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        /* Responsive Card Grid View */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredUrls.map((item) => {
            const shortUrl = getShortUrl(item);
            const isCopied = copiedId === item._id;
            const domain = getDomainName(item.originalUrl);

            return (
              <div
                key={item._id}
                className="group relative p-5 rounded-2xl bg-[#0c1220]/80 hover:bg-[#0e1628] border border-dark-border hover:border-indigo-500/40 transition-all duration-200 shadow-lg flex flex-col justify-between gap-4"
              >
                {/* Top: Short Code, Title & Click Badge */}
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-lg font-bold text-indigo-400 tracking-tight">
                        /{item.shortCode}
                      </span>
                      {item.title && (
                        <span className="px-2 py-0.5 rounded-md bg-slate-800/80 border border-slate-700 text-slate-300 text-xs font-medium truncate max-w-[170px]">
                          {item.title}
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-xs font-mono flex-shrink-0">
                      <MousePointerClick className="w-3.5 h-3.5" />
                      <span><strong>{item.clicks || 0}</strong> clicks</span>
                    </div>
                  </div>

                  {/* Destination URL Preview */}
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 truncate">
                    <Globe className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
                    <span className="text-slate-500 font-mono">Target:</span>
                    <a
                      href={item.originalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-300 hover:text-indigo-300 hover:underline truncate"
                      title={item.originalUrl}
                    >
                      {item.originalUrl}
                    </a>
                  </div>
                </div>

                {/* Bottom: Date & Actions Toolbar */}
                <div className="flex items-center justify-between pt-3 border-t border-dark-border/80 gap-2">
                  <div className="flex items-center gap-1 text-[11px] text-slate-500 font-mono truncate">
                    <Calendar className="w-3 h-3 text-slate-600 flex-shrink-0" />
                    <span className="truncate">{formatDate(item.createdAt)}</span>
                  </div>

                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <button
                      onClick={() => handleCopy(item._id, shortUrl)}
                      className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-all active:scale-95 border border-slate-700"
                      title="Copy short link"
                      aria-label="Copy short link"
                    >
                      {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{isCopied ? 'Copied' : 'Copy'}</span>
                    </button>

                    <a
                      href={shortUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-lg bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 hover:text-white transition-colors border border-indigo-500/30"
                      title="Open link"
                      aria-label="Open short link"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    <button
                      onClick={() => setSelectedQr({ url: shortUrl, title: item.title || item.originalUrl })}
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors border border-slate-700"
                      title="View QR Code"
                      aria-label="View QR Code"
                    >
                      <QrCode className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => setDeletingItem({ id: item._id, shortCode: item.shortCode })}
                      className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 hover:text-rose-300 transition-colors border border-rose-500/20"
                      title="Delete short link"
                      aria-label="Delete short link"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Custom Delete Confirmation Modal */}
      {deletingItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-sm bg-[#0c121e] border border-rose-500/30 rounded-2xl p-6 shadow-2xl z-10 animate-slide-up space-y-4">
            <div className="flex items-center gap-3 text-rose-400">
              <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-white">Delete Short Link?</h3>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Are you sure you want to permanently delete <strong className="font-mono text-white">/{deletingItem.shortCode}</strong>? This short link will stop redirecting immediately.
            </p>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDeletingItem(null)}
                disabled={isDeleting}
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                disabled={isDeleting}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold shadow-md transition-colors disabled:opacity-50"
              >
                {isDeleting ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Trash2 className="w-3.5 h-3.5" />}
                <span>{isDeleting ? 'Deleting...' : 'Delete Permanently'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* QR Code Modal when selected */}
      {selectedQr && (
        <QrModal
          isOpen={Boolean(selectedQr)}
          onClose={() => setSelectedQr(null)}
          shortUrl={selectedQr.url}
          title={selectedQr.title}
        />
      )}
    </div>
  );
};

