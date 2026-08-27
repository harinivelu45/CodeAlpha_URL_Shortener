import { customAlphabet } from 'nanoid';

// Alphanumeric characters excluding visually confusing characters (0, O, I, l)
const ALPHANUMERIC_CHARS = '23456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ';
const generateNanoid = customAlphabet(ALPHANUMERIC_CHARS, 6);

/**
 * Generate a unique random shortcode
 * @param {number} length 
 * @returns {string}
 */
export const generateShortCode = (length = 6) => {
  const generator = length === 6 ? generateNanoid : customAlphabet(ALPHANUMERIC_CHARS, length);
  return generator();
};

/**
 * Validate custom slug format (letters, numbers, dashes, underscores only; length 3-30)
 * @param {string} code 
 * @returns {boolean}
 */
export const isValidCustomCode = (code) => {
  if (!code || typeof code !== 'string') return false;
  const customSlugRegex = /^[a-zA-Z0-9_-]{3,30}$/;
  return customSlugRegex.test(code);
};
