/**
 * Resolves the fully reachable short URL for a given item or shortCode
 * Prioritizes environment configurations (VITE_PUBLIC_BASE_URL / VITE_BASE_URL),
 * then backend returned shortUrl, then window.location.origin fallback.
 * 
 * @param {Object|string} itemOrCode - URL object or shortcode string
 * @returns {string} Fully qualified short URL
 */
export const getShortUrl = (itemOrCode) => {
  if (!itemOrCode) return '';

  const shortCode = typeof itemOrCode === 'string' ? itemOrCode : itemOrCode?.shortCode;
  if (!shortCode) return '';

  // 1. Configured public base URL takes highest precedence for mobile & LAN reachability
  const publicBase = 
    import.meta.env.VITE_PUBLIC_BASE_URL || 
    import.meta.env.VITE_BASE_URL;

  if (publicBase && typeof publicBase === 'string' && publicBase.trim()) {
    const cleanedBase = publicBase.trim().replace(/\/+$/, '');
    return `${cleanedBase}/${shortCode}`;
  }

  // 2. Fallback to backend returned shortUrl if present and valid
  if (typeof itemOrCode === 'object' && itemOrCode?.shortUrl && typeof itemOrCode.shortUrl === 'string') {
    return itemOrCode.shortUrl;
  }

  // 3. Dynamic browser origin fallback (works in any host, domain, or preview port)
  if (typeof window !== 'undefined' && window.location && window.location.origin) {
    return `${window.location.origin.replace(/\/+$/, '')}/${shortCode}`;
  }

  // 4. Relative path fallback
  return `/${shortCode}`;
};

/**
 * Extracts a clean domain hostname for display
 * @param {string} url 
 * @returns {string} Clean hostname or original URL
 */
export const getDomainName = (url) => {
  if (!url) return '';
  try {
    const parsed = new URL(url.startsWith('http') ? url : `https://${url}`);
    return parsed.hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
};

